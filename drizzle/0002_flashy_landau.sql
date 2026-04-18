ALTER TABLE "first-strokes_avatar" ALTER COLUMN "imageUrl" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "first-strokes_avatar" ADD COLUMN "isActive" boolean DEFAULT true NOT NULL;

-- Null out default placeholder image URLs (no longer used).
UPDATE "first-strokes_avatar"
SET "imageUrl" = NULL
WHERE "imageUrl" LIKE '/assets/images/avatars/%';

-- Deactivate unconfigured default avatars so they don't appear in the play screen.
UPDATE "first-strokes_avatar"
SET "isActive" = false
WHERE "name" IN ('avatar1', 'avatar2', 'avatar3', 'avatar4', 'avatar5', 'avatar6');
