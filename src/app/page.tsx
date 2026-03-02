"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginScreen } from "~/components/login-screen";
import { LoadingPage } from "~/components/loading-page";
import { useAuth } from "~/lib/auth-context";

export default function HomePage() {
  const { user, isLoading, isDevMode } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user && !isDevMode) {
      router.replace("/home");
    }
  }, [user, isLoading, isDevMode, router]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (user && !isDevMode) {
    return null;
  }

  return <LoginScreen />;
}
