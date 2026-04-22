import Image from "next/image";

import { SoftCard } from "~/components/landing/soft-card";
import { SectionContainer } from "~/components/landing/section-container";
import { cn } from "~/lib/utils";

type Accent = "primary" | "sunshine" | "mint";

interface Step {
  numeral: string;
  accent: Accent;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
}

const STEPS: Step[] = [
  {
    numeral: "1",
    accent: "primary",
    title: "Add a friend",
    body: "Pick someone you love — a plushie, a family member, or your pet.",
    imageSrc: "/assets/images/screenshots/screen1.webp",
    imageAlt:
      "Three friends to pick from — a stuffed puppy, a child, a stuffed bunny.",
  },
  {
    numeral: "2",
    accent: "sunshine",
    title: "Tap the letters",
    body: "You see the face. You type the name. Momo cheers you on.",
    imageSrc: "/assets/images/screenshots/screen2.webp",
    imageAlt: "Gameplay spelling the name BELLA, with Momo at the keyboard.",
  },
  {
    numeral: "3",
    accent: "mint",
    title: "Celebrate",
    body: "Momo dances. Sparkles fly. Your friend smiles back.",
    imageSrc: "/assets/images/screenshots/screen3.webp",
    imageAlt: "Momo cheering on a keyboard with sparkles around.",
  },
];

const numeralBg: Record<Accent, string> = {
  primary: "bg-primary text-primary-foreground",
  sunshine: "bg-sunshine text-ink",
  mint: "bg-mint text-white",
};

export function HowSection() {
  return (
    <SectionContainer
      labelledBy="how-heading"
      className="flex flex-col items-center gap-10 text-center"
    >
      <h2
        id="how-heading"
        className="text-ink text-3xl font-bold text-balance md:text-5xl"
      >
        Three tiny steps
      </h2>

      <ol className="grid w-full list-none grid-cols-1 gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.numeral} className="flex">
            <SoftCard accent={step.accent} className="w-full">
              <div className="bg-cream border-fog/40 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-contain p-2"
                />
                <span
                  className={cn(
                    "absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold shadow-[var(--shadow-soft)]",
                    numeralBg[step.accent],
                  )}
                  aria-hidden="true"
                >
                  {step.numeral}
                </span>
              </div>
              <h3 className="text-ink text-xl font-bold md:text-2xl">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-base md:text-lg">
                {step.body}
              </p>
              <span className="sr-only">Step {index + 1}.</span>
            </SoftCard>
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}
