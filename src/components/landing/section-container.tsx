import { cn } from "~/lib/utils";

interface SectionContainerProps {
  id?: string;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionContainer({
  id,
  labelledBy,
  className,
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("mx-auto w-full max-w-5xl px-6 py-16 md:py-24", className)}
    >
      {children}
    </section>
  );
}
