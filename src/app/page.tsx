"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginScreen } from "~/components/login-screen";
import { LoadingPage } from "~/components/loading-page";
import { useAuth } from "~/lib/auth-context";

export default function HomePage() {
  const { user, isLoading, isLocalhost } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user && !isLocalhost) {
      router.replace("/home");
    }
  }, [user, isLoading, isLocalhost, router]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (user && !isLocalhost) {
    return null;
  }

  return <LoginScreen />;
}
