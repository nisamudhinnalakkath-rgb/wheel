# Kronos Forged Alloy Studio

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/visualizer`, upload a JPEG, PNG, or WebP car photo, choose a wheel and finish, then select **Apply with AI**.

## Enable AI wheel swaps

Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to a Gemini API key. Restart the dev server after changing environment variables. The default model is `gemini-3.1-flash-image`; override it with `GEMINI_IMAGE_MODEL` if needed.

When the key is missing, `/api/generate-alloy` returns the original image with `mode: "preview-fallback"`. The studio labels that state clearly and does not present it as an AI-generated wheel swap.

## Alloy catalog

The typed catalog lives in `src/data/alloys.ts`. To add a catalog alloy, add its product image, supported sizes, finish variants, fitment notes, and price. In the studio, **Add custom alloy image** adds a reference image for the current session.

AI image edits are estimates. Confirm PCD, offset, hub bore, brake clearance, load rating, and vehicle fitment with a wheel specialist before ordering.
