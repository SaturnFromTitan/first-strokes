"use client";

import { useRouter } from "next/navigation";

import { NavIconButton } from "~/components/ui/nav-icon-button";

export function LegalPageShell({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <main className="min-h-screen px-6 py-12">
      <NavIconButton
        aria-label="Back"
        onClick={() => router.push("/")}
        className="absolute top-5 left-5"
      />
      <div className="mx-auto max-w-2xl">
        <h1 className="text-primary mb-2 text-4xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="text-muted-foreground mb-10 text-sm">
          Last updated: {lastUpdated}
        </p>

        <div className="text-foreground/90 [&_h2]:text-foreground space-y-8 text-base leading-relaxed [&_h2]:mt-2 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3">
          {children}
        </div>
      </div>
    </main>
  );
}
