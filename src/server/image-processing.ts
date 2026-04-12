import sharp from 'sharp';

const AVATAR_DIMENSION = 600;
const AVATAR_QUALITY = 80;

/**
 * Resizes an uploaded avatar image to a square WebP at standard dimensions.
 * Input may be JPEG, PNG, WebP — sharp handles all of these.
 */
export async function processAvatarImage(input: Buffer): Promise<Buffer> {
  return sharp(input)
    .rotate() // respect EXIF orientation
    .resize(AVATAR_DIMENSION, AVATAR_DIMENSION, {
      fit: 'cover',
      position: 'centre',
    })
    .webp({ quality: AVATAR_QUALITY })
    .toBuffer();
}

export const PROCESSED_AVATAR_CONTENT_TYPE = 'image/webp';
