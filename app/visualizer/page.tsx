"use client";

import { ChangeEvent, DragEvent, KeyboardEvent, PointerEvent, useRef, useState } from "react";
import Link from "next/link";
import { SiteFrame, WheelArt } from "../components";
import { ALLOY_CATALOG, AlloyWheel } from "../../src/data/alloys";

type StudioMode = "3d" | "uploaded";
type GenerateResponse = {
  mode?: "ai-generated" | "preview-fallback";
  imageBase64?: string;
  mimeType?: string;
  message?: string;
  error?: string;
};
type ImagePayload = { dataUrl: string; base64: string; mimeType: string };
type AlloySelection = { alloy?: AlloyWheel; size?: string; finishIndex?: number };

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function loadImageFile(file: File): Promise<ImagePayload> {
  return new Promise((resolve, reject) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      reject(new Error("Choose a JPEG, PNG, or WebP image."));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error("Choose an image smaller than 20 MB."));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("This image could not be opened in your browser."));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
      resolve({ dataUrl, base64: dataUrl.split(",")[1] || "", mimeType: "image/jpeg" });
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("This image could not be decoded. Try a JPEG or PNG photo."));
    };
    image.src = objectUrl;
  });
}

function money(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export default function VisualizerPage() {
  const carInputRef = useRef<HTMLInputElement>(null);
  const alloyInputRef = useRef<HTMLInputElement>(null);
  const requestId = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);
  const dragStart = useRef<{ x: number; yaw: number } | null>(null);

  const [mode, setMode] = useState<StudioMode>("3d");
  const [carPhoto, setCarPhoto] = useState<ImagePayload | null>(null);
  const [alloys, setAlloys] = useState<AlloyWheel[]>(ALLOY_CATALOG);
  const [selectedId, setSelectedId] = useState(ALLOY_CATALOG[0].id);
  const [selectedSize, setSelectedSize] = useState(ALLOY_CATALOG[0].sizes[1]);
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [vehicle, setVehicle] = useState("Porsche 911 Carrera");
  const [yaw, setYaw] = useState(0);
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReadingCar, setIsReadingCar] = useState(false);

  const selectedAlloy = alloys.find((alloy) => alloy.id === selectedId) || alloys[0];
  const selectedFinish = selectedAlloy.finishes[selectedFinishIndex] || selectedAlloy.finishes[0];
  const selectedWheelIndex = Math.max(0, alloys.findIndex((alloy) => alloy.id === selectedAlloy.id));
  const selectedDiameter = Number.parseInt(selectedSize, 10) || 18;
  const wheelScale = selectedDiameter / 18;

  function cancelGeneration() {
    requestId.current += 1;
    activeRequest.current?.abort();
    activeRequest.current = null;
    setIsGenerating(false);
  }

  function invalidateResult(note = "") {
    cancelGeneration();
    setGeneratedUrl("");
    setStatusNote(note);
    setErrorMessage("");
  }

  async function handleCarUpload(file?: File) {
    if (!file) return;
    invalidateResult("Preparing your car photo...");
    setIsReadingCar(true);
    try {
      const payload = await loadImageFile(file);
      setCarPhoto(payload);
      setMode("uploaded");
      setStatusNote("Photo ready. Apply with AI to start the wheel swap.");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not load that photo.");
      setStatusNote("");
    } finally {
      setIsReadingCar(false);
    }
  }

  function onCarInputChange(event: ChangeEvent<HTMLInputElement>) {
    void handleCarUpload(event.target.files?.[0]);
    event.target.value = "";
  }

  function onDropPhoto(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    void handleCarUpload(event.dataTransfer.files?.[0]);
  }

  async function addCustomAlloy(file?: File) {
    if (!file) return;
    setErrorMessage("");
    try {
      const image = await loadImageFile(file);
      if (!image.base64 || image.base64.length > Math.ceil((8 * 1024 * 1024 * 4) / 3)) {
        throw new Error("Choose a custom wheel image smaller than 8 MB after compression.");
      }
      const name = window.prompt("Name this custom alloy", "My Custom Alloy")?.trim();
      if (!name) return;
      const custom: AlloyWheel = {
        id: `custom-${crypto.randomUUID()}`,
        name,
        code: "CUSTOM",
        spokeStyle: "Use uploaded image as the design reference",
        sizes: ['17"', '18"', '19"'],
        finishes: [
          { name: "As pictured", hex: "#b8b9b6", promptHint: "match the uploaded alloy reference image" },
          { name: "Gloss Black", hex: "#141416", promptHint: "high-gloss deep black painted finish with crisp rim highlights" },
          { name: "Gunmetal Grey", hex: "#4b525c", promptHint: "metallic gunmetal grey finish with realistic specular reflections" },
          { name: "Machined Silver", hex: "#d4d4d8", promptHint: "machined silver face with realistic metallic reflections" },
        ],
        imageUrl: image.dataUrl,
        priceInr: 0,
        pcdNotes: ["Custom wheel — confirm PCD with the wheel manufacturer"],
        fitmentNotes: "Custom reference image. Verify PCD, offset, hub bore, brake clearance, and load rating before ordering.",
        isCustom: true,
      };
      const nextSize = custom.sizes[1];
      setAlloys((current) => [custom, ...current]);
      setSelectedId(custom.id);
      setSelectedSize(nextSize);
      setSelectedFinishIndex(0);
      setGeneratedUrl("");
      setStatusNote("");
      if (mode === "uploaded" && carPhoto) void applyWithAi({ alloy: custom, size: nextSize, finishIndex: 0 });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Could not add that custom alloy image.");
    } finally {
      if (alloyInputRef.current) alloyInputRef.current.value = "";
    }
  }

  async function applyWithAi(selection: AlloySelection = {}) {
    const alloy = selection.alloy || selectedAlloy;
    const size = selection.size || selectedSize;
    const finishIndex = selection.finishIndex ?? selectedFinishIndex;
    const finish = alloy.finishes[finishIndex] || alloy.finishes[0];
    if (!carPhoto) {
      setErrorMessage("Upload or capture a car photo to use Uploaded Photo AI Mode.");
      carInputRef.current?.click();
      return;
    }

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    const currentRequest = ++requestId.current;
    setGeneratedUrl("");
    setErrorMessage("");
    setIsGenerating(true);
    setStatusNote("Analyzing wheel perspective & lighting...");
    const progressTimer = window.setTimeout(() => {
      if (requestId.current === currentRequest) setStatusNote("Generating realistic alloy swap...");
    }, 1100);

    try {
      const isCustomImage = alloy.imageUrl.startsWith("data:");
      const [mimePrefix, alloyImageBase64 = ""] = isCustomImage ? alloy.imageUrl.split(",") : ["", ""];
      const alloyImageMimeType = mimePrefix.match(/^data:([^;]+);base64$/)?.[1];
      const response = await fetch("/api/generate-alloy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          carImageBase64: carPhoto.base64,
          carMimeType: carPhoto.mimeType,
          alloyName: alloy.name,
          alloyCode: alloy.code,
          spokeStyle: alloy.spokeStyle,
          size,
          finishName: finish.name,
          finishPromptHint: finish.promptHint,
          fitmentNotes: `${alloy.fitmentNotes} PCD options: ${alloy.pcdNotes.join(", ")}.`,
          alloyImageUrl: isCustomImage ? undefined : alloy.imageUrl,
          alloyImageBase64: isCustomImage ? alloyImageBase64 : undefined,
          alloyImageMimeType: isCustomImage ? alloyImageMimeType : undefined,
        }),
      });
      const result = (await response.json()) as GenerateResponse;
      if (!response.ok) throw new Error(result.error || "The alloy swap could not be generated.");
      if (result.mode === "preview-fallback") {
        throw new Error("AI image editing is not configured. The server returned the original photo, so no wheel swap was applied. Add GEMINI_API_KEY to .env.local.");
      }
      if (result.mode !== "ai-generated" || !result.imageBase64 || !result.mimeType) {
        throw new Error(result.error || "The AI returned no edited image. Try a clear side-angle photo and retry.");
      }
      if (requestId.current !== currentRequest) return;
      setGeneratedUrl(`data:${result.mimeType};base64,${result.imageBase64}`);
      setStatusNote(`${alloy.name} · ${size} · ${finish.name} — AI wheel swap ready.`);
    } catch (error) {
      if (requestId.current !== currentRequest) return;
      if (error instanceof Error && error.name === "AbortError") return;
      setGeneratedUrl("");
      setStatusNote("");
      setErrorMessage(error instanceof Error ? error.message : "Unexpected image generation error. Please retry.");
    } finally {
      window.clearTimeout(progressTimer);
      if (requestId.current === currentRequest) {
        setIsGenerating(false);
        activeRequest.current = null;
      }
    }
  }

  function selectAlloy(alloy: AlloyWheel) {
    const nextSize = alloy.sizes.includes(selectedSize) ? selectedSize : alloy.sizes[0];
    setSelectedId(alloy.id);
    setSelectedSize(nextSize);
    setSelectedFinishIndex(0);
    if (mode === "uploaded" && carPhoto) void applyWithAi({ alloy, size: nextSize, finishIndex: 0 });
    else invalidateResult("");
  }

  function selectSize(size: string) {
    setSelectedSize(size);
    if (mode === "uploaded" && carPhoto) void applyWithAi({ size });
    else invalidateResult("");
  }

  function selectFinish(index: number) {
    setSelectedFinishIndex(index);
    if (mode === "uploaded" && carPhoto) void applyWithAi({ finishIndex: index });
    else invalidateResult("");
  }

  function switchMode(nextMode: StudioMode) {
    if (nextMode === mode) return;
    if (isGenerating) {
      cancelGeneration();
      setGeneratedUrl("");
      setStatusNote("Generation cancelled. Return to Uploaded Photo AI Mode and apply again.");
    } else if (nextMode === "uploaded" && !generatedUrl) {
      setStatusNote(carPhoto ? "Apply with AI to create a fresh photo-real wheel swap." : "Upload a real car photo to use Uploaded Photo AI Mode.");
    }
    setErrorMessage("");
    setMode(nextMode);
  }

  function resetStudio() {
    invalidateResult("");
    setCarPhoto(null);
    setMode("3d");
    setYaw(0);
    setErrorMessage("");
  }

  function onCarPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragStart.current = { x: event.clientX, yaw };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onCarPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;
    const delta = (event.clientX - dragStart.current.x) * 0.22;
    setYaw(Math.max(-24, Math.min(24, dragStart.current.yaw + delta)));
  }

  function onCarPointerUp() {
    dragStart.current = null;
  }

  function onCarKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") setYaw((value) => Math.max(-24, value - 5));
    if (event.key === "ArrowRight") setYaw((value) => Math.min(24, value + 5));
  }

  return (
    <SiteFrame>
      <main className="studio-page ai-studio-page">
        <section className="studio-heading">
          <div><span className="eyebrow red-kicker"><i /> KRONOS AI FITMENT STUDIO</span><h1>YOUR BUILD.<br /><em>VISUALIZED.</em></h1><p>Switch between an instant 3D build and an AI wheel swap on your own car.</p></div>
          <div className="studio-progress"><span className="active">01 <b>CONFIGURE</b></span><i /><span className={carPhoto ? "active" : ""}>02 <b>UPLOAD</b></span><i /><span className={generatedUrl ? "active" : ""}>03 <b>COMPARE</b></span></div>
        </section>

        <div className="studio-mode-switch" role="tablist" aria-label="Visualizer mode">
          <button role="tab" aria-selected={mode === "3d"} className={mode === "3d" ? "active" : ""} onClick={() => switchMode("3d")}>3D CAR VIEW <span>LIVE CONFIGURATION</span></button>
          <button role="tab" aria-selected={mode === "uploaded"} className={mode === "uploaded" ? "active" : ""} onClick={() => switchMode("uploaded")}>UPLOADED PHOTO AI MODE <span>REAL PHOTO EDIT</span></button>
        </div>

        <div className="studio-layout ai-studio-layout">
          <section className="studio-preview ai-studio-preview" aria-busy={isGenerating}>
            <div className="studio-preview-head">
              <span><i className={isGenerating ? "live-dot busy-dot" : "live-dot"} />{mode === "3d" ? "3D CAR VIEW · LIVE BUILD" : isGenerating ? statusNote : generatedUrl ? "AI SWAP RESULT" : "UPLOADED PHOTO AI MODE"}</span>
              <button className="reset-studio" onClick={resetStudio} disabled={isGenerating}>RESET BUILD ↻</button>
            </div>

            {mode === "3d" ? <div className="car3d-stage" tabIndex={0} role="img" aria-label={`Interactive 3D-style preview of ${vehicle} with ${selectedAlloy.name} wheels in ${selectedFinish.name}`} onPointerDown={onCarPointerDown} onPointerMove={onCarPointerMove} onPointerUp={onCarPointerUp} onPointerCancel={onCarPointerUp} onKeyDown={onCarKeyDown}>
              <div className="car3d-grid" /><span className="car3d-label">{vehicle.toUpperCase()} <i>·</i> {selectedSize} BUILD</span><div className="car3d-scene"><div className="car3d-platform"/><div className="car3d-model" style={{ transform: `perspective(1100px) rotateY(${yaw}deg)` }}><div className="car-shape"><div className="car-roof"/><div className="car-window front-window"/><div className="car-window rear-window"/><div className="car-body"/><div className="car-light"/><div className="car-wheel first" style={{ transform: `scale(${wheelScale})` }}><WheelArt variant={selectedWheelIndex} finish={selectedFinish.hex}/></div><div className="car-wheel second" style={{ transform: `scale(${wheelScale})` }}><WheelArt variant={selectedWheelIndex} finish={selectedFinish.hex}/></div></div></div><span className="car3d-hint">DRAG TO ROTATE <i>·</i> ← →</span></div>
              <div className="car3d-actions"><button onClick={() => setYaw((value) => Math.max(-24, value - 7))} aria-label="Rotate car left">↶</button><button onClick={() => setYaw(0)}>RESET VIEW</button><button onClick={() => setYaw((value) => Math.min(24, value + 7))} aria-label="Rotate car right">↷</button></div>
            </div> : <>
              <div className="ai-photo-stage" onDragOver={(event) => event.preventDefault()} onDrop={onDropPhoto}>
                {carPhoto ? <img className="ai-main-photo" src={generatedUrl || carPhoto.dataUrl} alt={generatedUrl ? "AI-generated alloy wheel swap" : "Uploaded car photo"} /> : <button className="photo-dropzone" onClick={() => carInputRef.current?.click()}><span className="upload-symbol">↑</span><b>UPLOAD OR CAPTURE YOUR CAR</b><small>Drag a photo here, or browse your device</small><small>JPEG, PNG or WebP · Up to 20 MB</small></button>}
                {(isReadingCar || isGenerating) && <div className="ai-loading"><span className="studio-spinner"/><b>{isGenerating ? statusNote : "Preparing your car photo..."}</b><small>{isGenerating ? "The new result will replace the previous preview." : "Optimizing your photo for the image model."}</small></div>}
                {generatedUrl && <span className="result-mode">AI GENERATED</span>}
                {!carPhoto && <input ref={carInputRef} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" hidden onChange={onCarInputChange} />}
              </div>
              {carPhoto && <div className="uploaded-photo-bar"><span>ORIGINAL PHOTO READY <i>·</i> {vehicle.toUpperCase()}</span><button onClick={() => carInputRef.current?.click()} disabled={isGenerating}>CHANGE PHOTO</button><input ref={carInputRef} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" hidden onChange={onCarInputChange} /></div>}
              {carPhoto && generatedUrl && <div className="before-after"><div className="before-after-heading"><span className="eyebrow">BEFORE / AFTER</span><span>{selectedAlloy.name} · {selectedSize} · {selectedFinish.name}</span></div><div className="before-after-grid"><figure><img src={carPhoto.dataUrl} alt="Original car photo before alloy wheel swap"/><figcaption><span>01 / ORIGINAL</span><b>{vehicle}</b></figcaption></figure><figure><img src={generatedUrl} alt="Generated car photo after alloy wheel swap"/><figcaption><span>02 / AI SWAP</span><b>{selectedSize} · {selectedFinish.name}</b></figcaption></figure></div><a className="primary-button result-download" href={generatedUrl} download={`${selectedAlloy.code.toLowerCase()}-alloy-swap.png`}>DOWNLOAD GENERATED IMAGE <span>↓</span></a></div>}
              {statusNote && !isGenerating && <p className="studio-status" role="status">{statusNote}</p>}
              {errorMessage && <p className="studio-error" role="alert">{errorMessage}</p>}
            </>}

            <input ref={alloyInputRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(event) => void addCustomAlloy(event.target.files?.[0])}/>
            {mode === "3d" && <div className="car3d-footer"><span>{selectedAlloy.name.toUpperCase()} <i>·</i> {selectedFinish.name.toUpperCase()}</span><button onClick={() => carInputRef.current?.click()}>UPLOAD CAR PHOTO <b>↗</b></button><input ref={carInputRef} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" hidden onChange={onCarInputChange}/></div>}
          </section>

          <aside className="studio-controls ai-catalog-panel">
            <div className="studio-step-label"><span>01</span><div><b>SELECT A REAL ALLOY</b><small>Catalog wheels or add your own image</small></div></div>
            <div className="alloy-list">{alloys.map((alloy) => <button key={alloy.id} className={`alloy-choice ${selectedId === alloy.id ? "selected" : ""}`} onClick={() => selectAlloy(alloy)} aria-pressed={selectedId === alloy.id} disabled={isGenerating}>
              <img src={alloy.imageUrl} alt={`${alloy.name} wheel reference`}/><span className="alloy-choice-copy"><b>{alloy.name}</b><small>{alloy.code} · {alloy.spokeStyle}</small><small>{alloy.sizes.join(" / ")} <i>·</i> {alloy.pcdNotes.slice(0, 2).join(" / ")}</small><strong>{alloy.priceInr ? money(alloy.priceInr) : "CUSTOM IMAGE"}</strong></span><i className="alloy-choice-dot"/>
            </button>)}</div>
            <button className="custom-alloy-button" onClick={() => alloyInputRef.current?.click()} disabled={isGenerating}>＋ ADD CUSTOM ALLOY IMAGE</button>
            <div className="control-divider"/>
            <div className="studio-step-label"><span>02</span><div><b>SIZE &amp; FINISH</b><small>{mode === "3d" ? "Changes update the car view instantly" : "Changes regenerate the uploaded photo"}</small></div></div>
            <label className="control-label">RIM SIZE</label><div className="diameter-pills">{selectedAlloy.sizes.map((size) => <button key={size} disabled={isGenerating} className={selectedSize === size ? "selected" : ""} onClick={() => selectSize(size)}>{size}</button>)}</div>
            <label className="control-label finish-control-label">FINISH <span>{selectedFinish.name}</span></label><div className="alloy-finish-list">{selectedAlloy.finishes.map((finish, index) => <button key={finish.name} disabled={isGenerating} className={selectedFinishIndex === index ? "selected" : ""} onClick={() => selectFinish(index)}><i style={{ backgroundColor: finish.hex }}/><span>{finish.name}</span>{selectedFinishIndex === index && <b>✓</b>}</button>)}</div>
            <div className="alloy-fitment-note"><span>FITMENT NOTES</span><p>{selectedAlloy.fitmentNotes}</p><small>PCD &nbsp; {selectedAlloy.pcdNotes.join(" · ")}</small></div>
            {mode === "uploaded" && <button className="primary-button generate-button apply-ai-button" onClick={() => void applyWithAi()} disabled={!carPhoto || isGenerating || isReadingCar}>{isGenerating ? statusNote.toUpperCase() : "APPLY WITH AI"}<span>↗</span></button>}
            {mode === "3d" && <button className="outline-button switch-upload-button" onClick={() => { if (!carPhoto) carInputRef.current?.click(); else switchMode("uploaded"); }}>{carPhoto ? "SWITCH TO UPLOADED PHOTO AI MODE" : "UPLOAD A CAR FOR AI SWAP"}<span>↗</span></button>}
            <p className="studio-disclaimer">AI edits can vary. Confirm PCD, offset, hub bore, and brake clearance with a fitment specialist.</p>
            <Link className="studio-help" href="/contact">NEED A FITMENT EXPERT? <b>LET’S TALK ↗</b></Link>
          </aside>
        </div>
      </main>
    </SiteFrame>
  );
}
