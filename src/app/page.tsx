"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginScreen } from "~/components/login-screen";
import { LoadingPage } from "~/components/loading-page";
import { useAuth } from "~/lib/auth-context";

export default function HomePage() {
  const { user, isLoading, isAuthDisabled } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user && !isAuthDisabled) {
      router.replace("/home");
    }
  }, [user, isLoading, isAuthDisabled, router]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (user && !isAuthDisabled) {
    return null;
  }

  return <LoginScreen />;
}
