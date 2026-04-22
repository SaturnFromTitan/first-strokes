import Link from "next/link";

import { LegalLinks } from "~/components/legal-links";
import { CONTACT_EMAIL } from "~/lib/utils";

export function LandingFooter() {
  return (
    <footer className="border-fog/60 mt-8 border-t">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-8 md:flex-row md:justify-between">
        <Link
          href="/"
          className="text-primary text-xl font-bold tracking-tight"
        >
          First Strokes
        </Link>

        <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
          <LegalLinks />
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-muted-foreground hover:text-foreground text-xs underline underline-offset-2 transition-colors"
          >
            Contact
          </a>
        </div>

        <p className="text-muted-foreground text-xs">© 2026 First Strokes</p>
      </div>
    </footer>
  );
}
