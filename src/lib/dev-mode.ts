import { env } from '~/env';

export function isDevMode(): boolean {
  return env.NEXT_PUBLIC_DANGEROUSLY_SKIP_AUTH;
}
