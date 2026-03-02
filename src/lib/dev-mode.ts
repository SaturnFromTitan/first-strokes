import { env } from '~/env';

export function isAuthDisabled(): boolean {
  return env.NEXT_PUBLIC_DANGEROUSLY_SKIP_AUTH;
}
