"use client";

import { AvatarGrid } from "~/components/avatar-grid";
import { LoadingPage } from "~/components/loading-page";
import { useRequireAuth } from "~/hooks/use-require-auth";

export default function PlayRoute() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) {
    return <LoadingPage />;
  }

  return <AvatarGrid />;
}
