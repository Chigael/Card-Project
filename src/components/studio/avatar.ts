// export const AVATAR_MAX_DIMENSION = 1200;

// const AVATAR_JPEG_QUALITY = 0.9;

// function loadImage(src: string): Promise<HTMLImageElement> {
//   return new Promise((resolve, reject) => {
//     const image = new Image();

//     image.onload = () => resolve(image);
//     image.onerror = () => reject(new Error("Could not read that image."));
//     image.src = src;
//   });
// }

// type DecodedSource = {
//   source: CanvasImageSource;
//   width: number;
//   height: number;
//   release?: () => void;
// };

// async function decodeSource(file: File): Promise<DecodedSource> {
//   /* createImageBitmap applies EXIF orientation consistently across browsers. */
//   if (typeof createImageBitmap === "function") {
//     try {
//       const bitmap = await createImageBitmap(file, {
//         imageOrientation: "from-image",
//       });

//       return {
//         source: bitmap,
//         width: bitmap.width,
//         height: bitmap.height,
//         release: () => bitmap.close(),
//       };
//     } catch {
//       /* Fall back to an <img> below. */
//     }
//   }

//   const objectUrl = URL.createObjectURL(file);

//   try {
//     const image = await loadImage(objectUrl);

//     return {
//       source: image,
//       width: image.naturalWidth || image.width,
//       height: image.naturalHeight || image.height,
//       release: () => URL.revokeObjectURL(objectUrl),
//     };
//   } catch (error) {
//     URL.revokeObjectURL(objectUrl);
//     throw error;
//   }
// }

// /**
//  * Downscale and re-encode an uploaded photo.
//  *
//  * Phone photos are often several megabytes and carry EXIF metadata. Exporting
//  * the card creates an SVG data URL that embeds the photo, so normalising it to
//  * a compact, correctly oriented JPEG makes the PNG export reliable while still
//  * looking sharp on the card.
//  */
// export async function prepareAvatar(file: File): Promise<string> {
//   const decoded = await decodeSource(file);

//   try {
//     if (!decoded.width || !decoded.height) {
//       throw new Error("Could not read that image.");
//     }

//     const scale = Math.min(1, AVATAR_MAX_DIMENSION / Math.max(decoded.width, decoded.height));

//     const width = Math.max(1, Math.round(decoded.width * scale));
//     const height = Math.max(1, Math.round(decoded.height * scale));

//     const canvas = document.createElement("canvas");

//     canvas.width = width;
//     canvas.height = height;

//     const context = canvas.getContext("2d");

//     if (!context) {
//       throw new Error("Image processing is unavailable.");
//     }

//     context.fillStyle = "#FBF7F0";
//     context.fillRect(0, 0, width, height);
//     context.drawImage(decoded.source, 0, 0, width, height);

//     const blob = await new Promise<Blob>((resolve, reject) => {
//       canvas.toBlob(
//         (value) => {
//           if (value) resolve(value);
//           else reject(new Error("Could not process image."));
//         },
//         "image/jpeg",
//         AVATAR_JPEG_QUALITY,
//       );
//     });

//     return URL.createObjectURL(blob);
//   } finally {
//     decoded.release?.();
//   }
// }



export const AVATAR_MAX_DIMENSION = 1200;

const AVATAR_JPEG_QUALITY = 0.9;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error("Could not read that image."));

    image.src = src;
  });
}

type DecodedSource = {
  source: CanvasImageSource;
  width: number;
  height: number;
  release?: () => void;
};

async function decodeSource(file: File): Promise<DecodedSource> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
      });

      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        release: () => bitmap.close(),
      };
    } catch {
      // Fall back to browser image decoding.
    }
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const image = await loadImage(objectUrl);

    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (error) {
    URL.revokeObjectURL(objectUrl);
    throw error;
  }
}

export async function prepareAvatar(file: File): Promise<string> {
  const decoded = await decodeSource(file);

  try {
    if (!decoded.width || !decoded.height) {
      throw new Error("Could not read that image.");
    }

    const scale = Math.min(
      1,
      AVATAR_MAX_DIMENSION /
        Math.max(decoded.width, decoded.height)
    );

    const width = Math.max(
      1,
      Math.round(decoded.width * scale)
    );

    const height = Math.max(
      1,
      Math.round(decoded.height * scale)
    );

    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Image processing is unavailable.");
    }

    context.fillStyle = "#FBF7F0";
    context.fillRect(0, 0, width, height);

    context.drawImage(
      decoded.source,
      0,
      0,
      width,
      height
    );

    // Return a data URL instead of a temporary blob URL.
    // This makes the uploaded image self-contained for PNG export.
    return canvas.toDataURL(
      "image/jpeg",
      AVATAR_JPEG_QUALITY
    );

  } finally {
    decoded.release?.();
  }
}
