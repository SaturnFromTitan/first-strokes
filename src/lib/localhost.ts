/**
 * Use in middleware and route handlers where the request is available.
 * Kept in lib so middleware (Edge) does not pull in next/headers.
 */
export function isLocalhostFromRequest(request: Request): boolean {
  try {
    const url = request.url ? new URL(request.url) : null;
    return url?.hostname === 'localhost';
  } catch {
    return false;
  }
}
