// Draws colors, wrap artwork and logos onto the machine photo.
// The photo (public/brand/machine-overlay.webp) has see-through panels that only carry
// light and shadow, so whatever is painted underneath looks like it is on the machine.

import { MAX_DESIGN_PICTURE } from "@/lib/contactForm";

export const PHOTO = { src: "/brand/machine-overlay.webp", w: 820, h: 1130 };
export const HIGHTECH_LOGO = { white: "/brand/logo-stacked-white.svg", black: "/brand/logo-stacked-black.svg" };

// Each face runs from x0 to x1. top and bottom are its corner heights at those edges.
const FRONT = { x0: 51, x1: 584, top: [202, 164.5], bottom: [1027, 1039] };
const SIDE = { x0: 584, x1: 769, top: [164.5, 217], bottom: [1039, 1015] };
// Widths of the real faces compared with the machine's height.
const FRONT_WIDTH = 0.65;
const SIDE_WIDTH = 0.45;

export const PANELS = [FRONT, SIDE]
  .map((f) => `M${f.x0} ${f.top[0]}L${f.x1} ${f.top[1]}V${f.bottom[1]}L${f.x0} ${f.bottom[0]}Z`)
  .join("");

/** Places a 100 × 100 logo box on the side panel, sheared and squeezed to match it. */
const LOGO = { x: 677, y: 490, width: 152, slope: 0.12, squeeze: 0.62 };
const sx = LOGO.width / 100;
const sy = sx / LOGO.squeeze;
export const LOGO_MATRIX = [sx, sx * LOGO.slope, 0, sy, LOGO.x - 50 * sx, LOGO.y - 50 * sy - 50 * sx * LOGO.slope] as const;
/** The small logo low on the front. */
export const SMALL_LOGO = { x: 463, y: 936, size: 74 };

export type WrapArea = "all" | "side";

export async function loadImage(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

function newCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  return { canvas, ctx: canvas.getContext("2d")! };
}

// SVG files can have no size of their own, so fall back to a square.
const sizeOf = (img: HTMLImageElement) => ({ w: img.naturalWidth || 800, h: img.naturalHeight || 800 });

/** Bends flat artwork around the machine. Returns an image the size of the photo. */
export async function wrapMachine(art: HTMLImageElement, area: WrapArea): Promise<string> {
  const flatWidth = area === "all" ? FRONT_WIDTH + SIDE_WIDTH : SIDE_WIDTH;
  const H = PHOTO.h;
  const flat = newCanvas(H * flatWidth, H);
  const { w, h } = sizeOf(art);
  const scale = Math.max(flat.canvas.width / w, H / h);
  flat.ctx.imageSmoothingQuality = "high";
  flat.ctx.drawImage(art, (flat.canvas.width - w * scale) / 2, (H - h * scale) / 2, w * scale, h * scale);

  const out = newCanvas(PHOTO.w, PHOTO.h);
  const paint = (face: typeof FRONT, from: number, width: number) => {
    const near = face.bottom[0] - face.top[0];
    const far = face.bottom[1] - face.top[1];
    const span = face.x1 - face.x0;
    // How far along the real face a given photo column is, allowing for perspective.
    const along = (t: number) => (t * far) / ((1 - t) * near + t * far);
    for (let i = 0; i < span; i++) {
      const t = (i + 0.5) / span;
      const top = face.top[0] + (face.top[1] - face.top[0]) * t;
      const bottom = face.bottom[0] + (face.bottom[1] - face.bottom[0]) * t;
      const a = (from + along(i / span) * width) * H;
      const b = (from + along((i + 1) / span) * width) * H;
      out.ctx.drawImage(flat.canvas, a, 0, Math.min(b, flat.canvas.width) - a, H, face.x0 + i, top, 1, bottom - top);
    }
  };
  if (area === "all") paint(FRONT, 0, FRONT_WIDTH);
  paint(SIDE, area === "all" ? FRONT_WIDTH : 0, SIDE_WIDTH);

  const blob = await new Promise<Blob | null>((done) => out.canvas.toBlob(done));
  if (!blob) throw new Error("The artwork could not be drawn.");
  return URL.createObjectURL(blob);
}

export type LogoVersions = { original: string; white: string; black: string };

/** Makes white and black see-through versions of a logo, next to the original. */
export function logoVersions(img: HTMLImageElement): LogoVersions {
  const size = sizeOf(img);
  const scale = Math.min(1, 800 / Math.max(size.w, size.h));
  const { canvas, ctx } = newCanvas(size.w * scale, size.h * scale);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  let original = canvas.toDataURL();
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = data.data;
  // If the corner is solid, treat its color as the background and drop it.
  const solid = px[3] > 250;
  const bg = [px[0], px[1], px[2]];
  if (solid) {
    for (let i = 0; i < px.length; i += 4) {
      const diff = Math.max(Math.abs(px[i] - bg[0]), Math.abs(px[i + 1] - bg[1]), Math.abs(px[i + 2] - bg[2]));
      px[i + 3] = Math.max(0, Math.min(255, (diff - 24) * 2.2));
    }
    // A white background is just the paper; any other color may be part of the logo.
    if (Math.min(...bg) > 240) {
      ctx.putImageData(data, 0, 0);
      original = canvas.toDataURL();
    }
  }
  const inOneColor = (value: number) => {
    for (let i = 0; i < px.length; i += 4) px[i] = px[i + 1] = px[i + 2] = value;
    ctx.putImageData(data, 0, 0);
    return canvas.toDataURL();
  };
  return { original, white: inOneColor(255), black: inOneColor(20) };
}

/** Flattens a design into one JPEG, to send with a quote request. */
export async function designPicture(design: { color: string; wrap: string | null; logo: string | null }): Promise<string> {
  const { canvas, ctx } = newCanvas(PHOTO.w, PHOTO.h);
  ctx.fillStyle = "#E7EFF8";
  ctx.fillRect(0, 0, PHOTO.w, PHOTO.h);
  ctx.fillStyle = design.color;
  ctx.fill(new Path2D(PANELS));
  if (design.wrap) ctx.drawImage(await loadImage(design.wrap), 0, 0);
  ctx.drawImage(await loadImage(PHOTO.src), 0, 0, PHOTO.w, PHOTO.h);
  if (design.logo) {
    const logo = await loadImage(design.logo);
    const { w, h } = sizeOf(logo);
    const drawIn = (x: number, y: number, box: number) => {
      const s = box / Math.max(w, h);
      ctx.drawImage(logo, x + (box - w * s) / 2, y + (box - h * s) / 2, w * s, h * s);
    };
    drawIn(SMALL_LOGO.x, SMALL_LOGO.y, SMALL_LOGO.size);
    ctx.setTransform(...LOGO_MATRIX);
    drawIn(0, 0, 100);
  }
  // Very detailed artwork can make a large file, so step the quality down until it fits.
  const picture = canvas.toDataURL("image/jpeg", 0.85);
  return picture.length <= MAX_DESIGN_PICTURE ? picture : canvas.toDataURL("image/jpeg", 0.5);
}
