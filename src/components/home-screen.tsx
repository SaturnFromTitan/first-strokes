"use client";

import { Play, LogOut, Settings, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { LegalLinks } from "~/components/legal-links";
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
        <button
          onClick={() => router.push("/play")}
          className="group bg-primary text-primary-foreground flex w-52 flex-col items-center gap-3 rounded-3xl px-12 py-8 shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
        >
          <Play className="h-12 w-12 transition-transform group-hover:scale-110 group-hover:rotate-3" />
          <span className="text-2xl font-bold">Play</span>
        </button>

        <button
          onClick={() => router.push("/configure")}
          className="group bg-secondary text-secondary-foreground flex w-52 flex-col items-center gap-3 rounded-3xl px-12 py-8 shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
        >
          <Settings className="h-12 w-12 transition-transform group-hover:rotate-90" />
          <span className="text-2xl font-bold">Configure Friends</span>
        </button>

        <button
          onClick={() => void handleDeleteAccount()}
          disabled={deleting}
          className="group border-border bg-card text-card-foreground flex w-52 flex-col items-center gap-3 rounded-3xl border-2 px-12 py-8 shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 disabled:opacity-50"
        >
          <Trash2 className="h-12 w-12 transition-transform group-hover:scale-110" />
          <span className="text-2xl font-bold">
            {deleting ? "Deleting…" : "Delete Account"}
          </span>
        </button>
      </div>

      <button
        onClick={signOut}
        className="border-border bg-card text-card-foreground flex items-center gap-2 rounded-2xl border-2 px-6 py-3 text-base font-semibold shadow transition-all hover:scale-105 active:scale-95"
      >
        <LogOut className="h-5 w-5" />
        Sign Out
      </button>

      <div className="mt-2">
        <LegalLinks />
      </div>
    </main>
  );
}
