import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 120;

type GenerateAlloyRequest = {
  carImageBase64?: string;
  carMimeType?: string;
  alloyName?: string;
  alloyCode?: string;
  spokeStyle?: string;
  size?: string;
  finishName?: string;
  finishPromptHint?: string;
  fitmentNotes?: string;
  alloyImageUrl?: string;
  alloyImageBase64?: string;
  alloyImageMimeType?: string;
};

const IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const APPROVED_IMAGE_HOSTS = new Set([
  "jpmgroup.co.in",
  "wheelsandaudio.com",
  "images.vannetukku.fi",
  "images.unsplash.com",
]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_BASE64_LENGTH = Math.ceil((MAX_IMAGE_BYTES * 4) / 3);
const MAX_REQUEST_BYTES = 22 * 1024 * 1024;

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function decodeBase64(data: string, mimeType: string) {
  const normalized = data.replace(/^data:[^,]+,/, "").replace(/\s/g, "");
  if (!normalized || normalized.length > MAX_BASE64_LENGTH) return null;
  const buffer = Buffer.from(normalized, "base64");
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) return null;
  return { buffer, mimeType };
}

async function loadWheelReference(
  body: GenerateAlloyRequest,
): Promise<{ data: string; mimeType: string } | null> {
  if (body.alloyImageBase64) {
    const mimeType = body.alloyImageMimeType || "image/jpeg";
    if (!IMAGE_MIME_TYPES.has(mimeType)) throw new Error("Wheel reference must be a JPEG, PNG, or WebP image.");
    const image = decodeBase64(body.alloyImageBase64, mimeType);
    if (!image) throw new Error("Wheel reference image is too large or invalid.");
    return { data: image.buffer.toString("base64"), mimeType };
  }

  if (!body.alloyImageUrl) return null;
  const url = new URL(body.alloyImageUrl);
  // Catalog URLs are curated product-image hosts. Do not fetch arbitrary user supplied URLs.
  if (url.protocol !== "https:" || !APPROVED_IMAGE_HOSTS.has(url.hostname)) {
    throw new Error("Wheel reference URL is not from the approved catalog image host.");
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: "error" });
  if (!response.ok) throw new Error("Could not load the selected wheel reference image.");
  const mimeType = response.headers.get("content-type")?.split(";")[0] || "";
  const contentLength = Number(response.headers.get("content-length") || 0);
  if (!IMAGE_MIME_TYPES.has(mimeType) || contentLength > MAX_IMAGE_BYTES) {
    throw new Error("Selected wheel reference must be a JPEG, PNG, or WebP image under 8 MB.");
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) throw new Error("Selected wheel reference image is too large.");
  return { data: buffer.toString("base64"), mimeType };
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_REQUEST_BYTES) return jsonError("Combined car and wheel images must be smaller than 22 MB.", 413);
    const body = (await request.json()) as GenerateAlloyRequest;
    if (!body.carImageBase64) return jsonError("Upload a car photo before applying a wheel.", 400);

    const carMimeType = body.carMimeType || "image/jpeg";
    if (!IMAGE_MIME_TYPES.has(carMimeType)) {
      return jsonError("Car photo must be a JPEG, PNG, or WebP image.", 400);
    }
    const carImage = decodeBase64(body.carImageBase64, carMimeType);
    if (!carImage) return jsonError("Car photo is empty, invalid, or larger than 8 MB.", 413);

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        mode: "preview-fallback",
        message: "GEMINI_API_KEY is not configured. Showing the original photo as a preview; add the key to .env.local to enable AI wheel swaps.",
        imageBase64: carImage.buffer.toString("base64"),
        mimeType: carMimeType,
      });
    }

    let wheelReference: { data: string; mimeType: string } | null;
    try {
      wheelReference = await loadWheelReference(body);
    } catch (error) {
      return jsonError(error instanceof Error ? error.message : "Invalid wheel reference image.", 400);
    }

    const prompt = [
      "Photorealistically edit the FIRST input image: replace only the visible wheels on the car with the alloy wheel shown in the SECOND input image.",
      `Wheel: ${body.alloyName || "custom alloy"} (${body.alloyCode || "custom"}), ${body.spokeStyle || "matching the reference photo"}.`,
      `Requested diameter: ${body.size || "as selected"}. Finish: ${body.finishName || "as shown"} — ${body.finishPromptHint || "match the chosen finish faithfully"}.`,
      body.fitmentNotes ? `Fitment context: ${body.fitmentNotes}` : "",
      "Preserve the original car's exact identity, body panels, paint, windows, lights, camera viewpoint, perspective, background, lighting, reflections, and ground shadows. Keep the original composition and aspect ratio.",
      "Change only the wheel/rim areas that are visible in the source photo. Keep tire size and position plausible for the selected diameter. Match the wheel perspective, occlusion, focus, reflections, and shadows to the photograph.",
      "Use the second image only as the wheel design and finish reference. Do not copy its car, background, or camera angle. Do not add text, logos, extra objects, or alter any other part of the first image.",
      "Return one edited image only. If a wheel is not visible or cannot be edited confidently, leave that area unchanged rather than inventing a new view.",
    ].filter(Boolean).join("\n");

    const parts: Array<Record<string, unknown>> = [
      { text: prompt },
      { inlineData: { mimeType: carImage.mimeType, data: carImage.buffer.toString("base64") } },
    ];
    if (wheelReference) parts.push({ inlineData: { mimeType: wheelReference.mimeType, data: wheelReference.data } });

    const model = process.env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image";
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts }],
          generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
        }),
        signal: AbortSignal.timeout(110000),
      },
    );

    const result = (await upstream.json()) as {
      error?: { message?: string };
      candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string }; text?: string }> } }>;
    };
    if (!upstream.ok) {
      return jsonError(result.error?.message || "Gemini could not generate the alloy swap.", upstream.status);
    }

    const output = result.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData;
    if (!output?.data) return jsonError("The image model returned no edited image. Try a clearer side-angle car photo.", 502);

    return NextResponse.json({ mode: "ai-generated", imageBase64: output.data, mimeType: output.mimeType || "image/png" });
  } catch (error) {
    if (error instanceof SyntaxError) return jsonError("Request body must contain valid JSON.", 400);
    if (error instanceof Error && error.name === "TimeoutError") return jsonError("Image generation timed out. Try a smaller photo and retry.", 504);
    console.error("Alloy generation error:", error);
    return jsonError("Unexpected error while generating the alloy wheel swap.", 500);
  }
}
