'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '~/lib/auth-context';

const DEFAULT_REDIRECT = '/';

/**
 * Requires the user to be authenticated. Redirects to the login page when
 * auth has resolved and there is no user. Use on protected route pages.
 */
export function useRequireAuth(redirectTo = DEFAULT_REDIRECT) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace(redirectTo);
    }
  }, [user, isLoading, router, redirectTo]);

  return { user, isLoading };
}
