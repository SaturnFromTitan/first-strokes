import Link from "next/link";

export function LegalLinks() {
  return (
    <p className="text-muted-foreground text-xs">
      <Link
        href="/privacy"
        className="hover:text-foreground underline underline-offset-2 transition-colors"
      >
        Privacy Policy
      </Link>
      <span className="mx-2">&middot;</span>
      <Link
        href="/terms"
        className="hover:text-foreground underline underline-offset-2 transition-colors"
      >
        Terms of Service
      </Link>
    </p>
  );
}
