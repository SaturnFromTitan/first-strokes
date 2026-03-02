import { headers } from 'next/headers';

/**
 * Use in server actions and server code where the request is not available.
 * Reads host from next/headers.
 */
export async function isLocalhostFromHeaders(): Promise<boolean> {
  const host = (await headers()).get('host') ?? '';
  return host.includes('localhost');
}
