import { toCanvas } from "html-to-image";

const AVATAR_SELECTOR = "img[data-card-avatar]";
const AVATAR_FRAME_SELECTOR = "[data-card-avatar-frame]";
const BADGE_SELECTOR = "[data-card-badge]";

export type RenderCardOptions = {
  pixelRatio?: number;
  backgroundColor?: string;
};

type CoverRect = {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
};

function coverSourceRect(image: HTMLImageElement, destinationAspect: number): CoverRect {
  const sourceWidth = image.naturalWidth;
  const sourceHeight = image.naturalHeight;
  const sourceAspect = sourceWidth / sourceHeight;

  // Match CSS `object-fit: cover` with the default center position.
  if (sourceAspect > destinationAspect) {
    const width = sourceHeight * destinationAspect;

    return {
      sx: (sourceWidth - width) / 2,
      sy: 0,
      sw: width,
      sh: sourceHeight,
    };
  }

  const height = sourceWidth / destinationAspect;

  return {
    sx: 0,
    sy: (sourceHeight - height) / 2,
    sw: sourceWidth,
    sh: height,
  };
}

function addRoundedRect(
  path: Path2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radiusX: number,
  radiusY: number,
) {
  const rx = Math.min(Math.max(radiusX, 0), width / 2);
  const ry = Math.min(Math.max(radiusY, 0), height / 2);

  path.moveTo(x + rx, y);
  path.lineTo(x + width - rx, y);
  path.quadraticCurveTo(x + width, y, x + width, y + ry);
  path.lineTo(x + width, y + height - ry);
  path.quadraticCurveTo(x + width, y + height, x + width - rx, y + height);
  path.lineTo(x + rx, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - ry);
  path.lineTo(x, y + ry);
  path.quadraticCurveTo(x, y, x + rx, y);
  path.closePath();
}

async function waitForImage(image: HTMLImageElement): Promise<HTMLImageElement | null> {
  if (!image.complete && typeof image.decode === "function") {
    try {
      await image.decode();
    } catch {
      // Fall through to the naturalWidth check below.
    }
  }

  return image.naturalWidth > 0 ? image : null;
}

/**
 * WebKit (Safari / iOS) rasterises the SVG `<foreignObject>` used by
 * html-to-image before nested data-URL images have decoded, so large uploaded
 * photos silently disappear from the export. Repaint the photo onto the
 * rendered canvas ourselves, using the element's real layout box so it stays
 * pixel-aligned with the rest of the card.
 */
async function paintAvatarOntoCanvas(canvas: HTMLCanvasElement, card: HTMLElement) {
  const image = card.querySelector<HTMLImageElement>(AVATAR_SELECTOR);

  if (!image) return;

  const frame = image.closest<HTMLElement>(AVATAR_FRAME_SELECTOR) ?? image.parentElement;

  if (!frame) return;

  const source = await waitForImage(image);

  if (!source) return;

  const context = canvas.getContext("2d");

  if (!context) return;

  const cardRect = card.getBoundingClientRect();
  const frameRect = frame.getBoundingClientRect();

  if (!cardRect.width || !cardRect.height) return;

  const scaleX = canvas.width / cardRect.width;
  const scaleY = canvas.height / cardRect.height;

  if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY)) return;

  const x = (frameRect.left - cardRect.left) * scaleX;
  const y = (frameRect.top - cardRect.top) * scaleY;
  const width = frameRect.width * scaleX;
  const height = frameRect.height * scaleY;

  if (width <= 0 || height <= 0) return;

  const frameStyle = window.getComputedStyle(frame);
  const radiusX = (parseFloat(frameStyle.borderTopLeftRadius) || 0) * scaleX;
  const radiusY = (parseFloat(frameStyle.borderTopLeftRadius) || 0) * scaleY;

  const crop = coverSourceRect(source, width / height);

  context.save();

  const clip = new Path2D();

  addRoundedRect(clip, x, y, width, height, radiusX, radiusY);

  // The badge sits on top of the photo's bottom edge, so exclude the
  // overlapping area to preserve the same stacking as the live card.
  const badge = card.querySelector<HTMLElement>(BADGE_SELECTOR);

  if (badge) {
    const badgeRect = badge.getBoundingClientRect();

    const left = Math.max(badgeRect.left, frameRect.left);
    const top = Math.max(badgeRect.top, frameRect.top);
    const right = Math.min(badgeRect.right, frameRect.right);
    const bottom = Math.min(badgeRect.bottom, frameRect.bottom);

    if (right > left && bottom > top) {
      clip.rect(
        (left - cardRect.left) * scaleX,
        (top - cardRect.top) * scaleY,
        (right - left) * scaleX,
        (bottom - top) * scaleY,
      );
    }
  }

  context.clip(clip, "evenodd");
  context.drawImage(source, crop.sx, crop.sy, crop.sw, crop.sh, x, y, width, height);

  context.restore();
}

export async function renderCardToCanvas(
  card: HTMLElement,
  options: RenderCardOptions = {},
): Promise<HTMLCanvasElement> {
  const canvas = await toCanvas(card, {
    pixelRatio: options.pixelRatio ?? 3,
    backgroundColor: options.backgroundColor ?? "#DA251C",
    cacheBust: false,
    skipFonts: false,
    style: {
      margin: "0",
    },
  });

  await paintAvatarOntoCanvas(canvas, card);

  return canvas;
}

export function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  if (typeof canvas.toBlob !== "function") {
    return Promise.reject(new Error("Could not generate the PNG file."));
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not generate the PNG file."));
      }
    }, "image/png");
  });
}
