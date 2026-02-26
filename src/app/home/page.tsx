"use client";

import { HomeScreen } from "~/components/home-screen";
import { LoadingPage } from "~/components/loading-page";
import { useRequireAuth } from "~/hooks/use-require-auth";

export default function HomeRoute() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) {
    return <LoadingPage />;
  }

  return <HomeScreen />;
}
