"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ConfigureScreen } from "~/components/configure-screen";
import { useAuth } from "~/lib/auth-context";

export default function ConfigureRoute() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <main className="bg-background flex min-h-screen items-center justify-center">
        <div className="animate-float text-primary text-4xl font-semibold">
          Loading...
        </div>
      </main>
    );
  }

  return <ConfigureScreen />;
}
