import { AVATAR_DIMENSION, AVATAR_QUALITY } from './avatar-image-constants';

/**
 * Resize + WebP-encode an avatar image in the browser before upload.
 * Matches the server-side sharp pipeline (600x600 cover crop, WebP q80)
 * so the server re-encode becomes a cheap no-op for the common case.
 * Throws if the browser can't produce a WebP blob — callers should fall
 * back to uploading the original file.
 */
export async function processAvatarImageClient(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: 'from-image',
  });

  try {
    const side = Math.min(bitmap.width, bitmap.height);
    const sx = (bitmap.width - side) / 2;
    const sy = (bitmap.height - side) / 2;

    const canvas = document.createElement('canvas');
    canvas.width = AVATAR_DIMENSION;
    canvas.height = AVATAR_DIMENSION;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');
    ctx.drawImage(
      bitmap,
      sx,
      sy,
      side,
      side,
      0,
      0,
      AVATAR_DIMENSION,
      AVATAR_DIMENSION,
    );

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/webp', AVATAR_QUALITY / 100),
    );
    if (!blob) throw new Error('Canvas toBlob returned null');
    return blob;
  } finally {
    bitmap.close();
  }
}
