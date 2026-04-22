import { cn } from "~/lib/utils";

type Accent = "primary" | "sunshine" | "mint";

interface SoftCardProps {
  accent?: Accent;
  className?: string;
  children: React.ReactNode;
}

const accentRing: Record<Accent, string> = {
  primary: "ring-primary-soft",
  sunshine: "ring-sunshine/30",
  mint: "ring-mint/30",
};

export function SoftCard({
  accent = "primary",
  className,
  children,
}: SoftCardProps) {
  return (
    <div
      className={cn(
        "bg-cloud border-fog flex flex-col items-center gap-4 rounded-3xl border-2 p-8 text-center shadow-[var(--shadow-lift)] ring-4 transition-shadow ring-inset hover:shadow-[var(--shadow-lift-hover)]",
        accentRing[accent],
        className,
      )}
    >
      {children}
    </div>
  );
}
