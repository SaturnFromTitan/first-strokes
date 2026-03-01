import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function LegalPageShell({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="bg-background min-h-screen px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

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
