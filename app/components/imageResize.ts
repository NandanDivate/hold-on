import type { PreparedImage } from "./types";

const MAX_DIMENSION = 1280;
const INITIAL_QUALITY = 0.8;
const MAX_BASE64_CHARS = 1_500_000;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read image file."));
    };
    img.src = objectUrl;
  });
}

export async function resizeImageToJpeg(file: File): Promise<PreparedImage> {
  const img = await loadImage(file);

  const longestSide = Math.max(img.width, img.height);
  const scale = longestSide > MAX_DIMENSION ? MAX_DIMENSION / longestSide : 1;
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not prepare image.");
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  let quality = INITIAL_QUALITY;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  let base64 = dataUrl.split(",")[1] ?? "";

  while (base64.length > MAX_BASE64_CHARS && quality > 0.35) {
    quality = Math.max(0.35, quality - 0.15);
    dataUrl = canvas.toDataURL("image/jpeg", quality);
    base64 = dataUrl.split(",")[1] ?? "";
  }

  if (!base64 || base64.length > MAX_BASE64_CHARS) {
    throw new Error("Image is still too large after resizing.");
  }

  return {
    previewUrl: dataUrl,
    imageBase64: base64,
    mimeType: "image/jpeg",
  };
}
