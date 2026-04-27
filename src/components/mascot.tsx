import Image from "next/image";

export type MascotVariant =
  | "idle"
  | "wave"
  | "cheer"
  | "peek"
  | "dance"
  | "sign";

export const ALL_MASCOT_VARIANTS: readonly MascotVariant[] = [
  "idle",
  "wave",
  "cheer",
  "peek",
  "dance",
  "sign",
];

// Vertical offset (in % of image height) to align keyboard baselines.
// Measured from the optimized 512×512 webp content bounds.
// Positive = shift down, negative = shift up relative to idle baseline.
const BASELINE_OFFSET: Partial<Record<MascotVariant, number>> = {
  wave: 5.5,
  cheer: 6,
  peek: 3,
};

interface MascotProps {
  variant: MascotVariant;
  /** Tailwind size classes, e.g. "h-24 w-24" */
  size?: string;
  /** Animation class applied to the wrapper */
  animation?: string;
  /** Extra classes on the wrapper */
  className?: string;
  priority?: boolean;
}

export function Mascot({
  variant,
  size = "h-24 w-24",
  animation = "",
  className = "",
  priority = false,
}: MascotProps) {
  const offset = BASELINE_OFFSET[variant] ?? 0;

  return (
    <div
      className={`relative ${size} ${animation} ${className}`}
      aria-hidden="true"
    >
      <Image
        src={`/assets/images/mascot/${variant}.webp`}
        alt=""
        fill
        sizes="256px"
        draggable={false}
        className="object-contain object-bottom"
        style={offset ? { transform: `translateY(-${offset}%)` } : undefined}
        priority={priority}
      />
    </div>
  );
}
