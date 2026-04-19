import sharp from 'sharp';

import {
  FRIEND_IMAGE_DIMENSION,
  FRIEND_IMAGE_QUALITY,
} from '~/lib/friend-image-constants';

/**
 * Resizes an uploaded friend image to a square WebP at standard dimensions.
 * Input may be JPEG, PNG, WebP — sharp handles all of these.
 */
export async function processFriendImage(input: Buffer): Promise<Buffer> {
  return sharp(input)
    .rotate() // respect EXIF orientation
    .resize(FRIEND_IMAGE_DIMENSION, FRIEND_IMAGE_DIMENSION, {
      fit: 'cover',
      position: 'centre',
    })
    .webp({ quality: FRIEND_IMAGE_QUALITY })
    .toBuffer();
}

export const PROCESSED_FRIEND_IMAGE_CONTENT_TYPE = 'image/webp';
