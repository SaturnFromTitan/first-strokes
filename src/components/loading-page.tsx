import { Loader2 } from "lucide-react";

export function LoadingPage() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-screen items-center justify-center"
    >
      <Loader2 className="text-primary h-12 w-12 animate-spin" />
    </main>
  );
}
