/**
 * Sanitizes an avatar name to only allow:
 * - ASCII letters and digits (a-zA-Z0-9)
 * - German special characters: äöüÄÖÜß
 * Used when updating state and when persisting to the database.
 */
export function sanitizeAvatarName(name: string): string {
  return name.replace(/[^a-zA-Z0-9äöüÄÖÜß]/g, '');
}
