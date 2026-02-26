"use client";

import { ConfigureScreen } from "~/components/configure-screen";
import { LoadingPage } from "~/components/loading-page";
import { useRequireAuth } from "~/hooks/use-require-auth";

export default function ConfigureRoute() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) {
    return <LoadingPage />;
  }

  return <ConfigureScreen />;
}
