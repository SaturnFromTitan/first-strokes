"use client";

import { Play, LogOut, Settings, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { LegalLinks } from "~/components/legal-links";
import { Button } from "~/components/ui/button";
import { useAuth } from "~/lib/auth-context";
import { deleteAccountAction } from "~/server/actions/account";

export function HomeScreen() {
  const { signOut } = useAuth();
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure? This will delete your account and all your data.",
    );
    if (!confirmed) return;

    setDeleting(true);
    const result = await deleteAccountAction();
    setDeleting(false);

    if (result.error) {
      window.alert(result.error);
      return;
    }

    signOut();
  };

  return (
    <main className="bg-background flex min-h-screen flex-col items-center justify-center gap-12 p-6">
      <div className="flex flex-col items-center gap-3">
        <h1 className="animate-float text-primary text-5xl font-bold tracking-tight md:text-7xl">
          First Strokes
        </h1>
        <p className="text-muted-foreground text-center text-lg font-medium text-balance md:text-xl">
          Configure your loved ones and give it a go!
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row">
        <Button
          onClick={() => router.push("/play")}
          className="group w-52 flex-col gap-3 rounded-3xl px-12 py-8"
        >
          <Play className="h-12 w-12 transition-transform group-hover:scale-110 group-hover:rotate-3" />
          <span className="text-2xl">Play</span>
        </Button>

        <Button
          variant="secondary"
          onClick={() => router.push("/configure")}
          className="group w-52 flex-col gap-3 rounded-3xl px-12 py-8"
        >
          <Settings className="h-12 w-12 transition-transform group-hover:rotate-90" />
          <span className="text-2xl">Configure Friends</span>
        </Button>

        <Button
          variant="secondary"
          onClick={() => void handleDeleteAccount()}
          disabled={deleting}
          className="group w-52 flex-col gap-3 rounded-3xl px-12 py-8"
        >
          <Trash2 className="h-12 w-12 transition-transform group-hover:scale-110" />
          <span className="text-2xl">
            {deleting ? "Deleting…" : "Delete Account"}
          </span>
        </Button>
      </div>

      <Button
        variant="secondary"
        onClick={signOut}
        className="min-h-12 px-6 py-3 text-base md:min-h-12"
      >
        <LogOut className="h-5 w-5" />
        Sign Out
      </Button>

      <div className="mt-2">
        <LegalLinks />
      </div>
    </main>
  );
}
