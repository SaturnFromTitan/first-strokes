import { SectionContainer } from "~/components/landing/section-container";
import { cn } from "~/lib/utils";

type Accent = "primary" | "sunshine" | "mint";

interface Step {
  numeral: string;
  accent: Accent;
  title: string;
  body: string;
}

const STEPS: Step[] = [
  {
    numeral: "1",
    accent: "primary",
    title: "Add a friend",
    body: "Pick someone you love — a plushie, a family member, or your pet.",
  },
  {
    numeral: "2",
    accent: "sunshine",
    title: "Tap the letters",
    body: "You see the face. You type the name. Momo cheers you on.",
  },
  {
    numeral: "3",
    accent: "mint",
    title: "Celebrate",
    body: "Momo dances. Sparkles fly. Your friend smiles back.",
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
        className="text-ink pb-3 text-3xl font-bold text-balance md:text-5xl"
      >
        The Game
      </h2>

      <ol className="grid w-full list-none grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((step, index) => (
          <li
            key={step.numeral}
            className="flex flex-col items-center gap-5 text-center"
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold shadow-[var(--shadow-soft)]",
                  numeralBg[step.accent],
                )}
                aria-hidden="true"
              >
                {step.numeral}
              </span>
              <h3 className="text-ink text-xl font-bold md:text-2xl">
                {step.title}
              </h3>
            </div>

            <p className="text-muted-foreground max-w-sm text-base md:text-lg">
              {step.body}
            </p>
            <span className="sr-only">Step {index + 1}.</span>
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}
