ALTER TABLE "first-strokes_avatar" RENAME TO "first-strokes_friend";--> statement-breakpoint
ALTER TABLE "first-strokes_friend" DROP CONSTRAINT "first-strokes_avatar_userId_first-strokes_user_id_fk";
--> statement-breakpoint
DROP INDEX "avatar_user_id_idx";--> statement-breakpoint
DROP INDEX "avatar_user_order_idx";--> statement-breakpoint
ALTER TABLE "first-strokes_friend" ADD CONSTRAINT "first-strokes_friend_userId_first-strokes_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."first-strokes_user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "friend_user_id_idx" ON "first-strokes_friend" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "friend_user_order_idx" ON "first-strokes_friend" USING btree ("userId","order");
