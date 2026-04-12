DROP TABLE "first-strokes_post" CASCADE;

-- Rename default avatar image URLs from .jpg to .webp.
-- The static assets were converted to WebP during the image optimisation refactor;
-- existing rows still reference the old .jpg paths which no longer exist in public/.
UPDATE "first-strokes_avatar"
SET "imageUrl" = replace("imageUrl", '.jpg', '.webp')
WHERE "imageUrl" LIKE '/assets/images/avatars/%.jpg';
