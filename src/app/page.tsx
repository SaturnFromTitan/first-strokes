"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginScreen } from "~/components/login-screen";
import { useAuth } from "~/lib/auth-context";

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace("/home");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <main className="bg-background flex min-h-screen items-center justify-center">
        <div className="animate-float text-primary text-4xl font-semibold">
          Loading...
        </div>
      </main>
    );
  }

  if (user) {
    return null;
  }

  return <LoginScreen />;
}
