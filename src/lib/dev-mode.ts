import { env } from '~/env';

export function isDevMode(): boolean {
  return env.NEXT_PUBLIC_DEV_MODE === 'true';
}
