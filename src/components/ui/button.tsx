"use client";

import { Loader2 } from "lucide-react";
import { forwardRef } from "react";

import { playPrimaryPress, playSecondaryPress } from "~/lib/sound";
import { cn } from "~/lib/utils";

type Variant = "primary" | "secondary";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  silent?: boolean;
  loading?: boolean;
  loadingLabel?: string;
};

const base = [
  "inline-flex items-center justify-center gap-3 rounded-2xl font-bold",
  "transition-all duration-200 ease-out",
  "min-h-16 md:min-h-[88px] px-8 py-4",
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
  "hover:scale-[1.04] active:scale-[0.96]",
  "disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100",
].join(" ");

const variants: Record<Variant, string> = {
  primary: [
    "bg-primary text-primary-foreground shadow-lift animate-breathe",
    "hover:shadow-[var(--shadow-lift-hover)]",
    "disabled:opacity-50 disabled:animate-none disabled:shadow-none",
  ].join(" "),
  secondary: [
    "bg-cloud text-ink border-2 border-fog shadow-soft",
    "hover:border-primary-soft",
    "disabled:opacity-50 disabled:shadow-none",
  ].join(" "),
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      type,
      silent,
      loading,
      loadingLabel,
      disabled,
      onPointerDown,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        disabled={disabled ?? loading}
        aria-busy={loading ? true : undefined}
        className={cn(base, variants[variant], className)}
        onPointerDown={(event) => {
          if (loading) return;
          if (!silent) {
            if (variant === "primary") playPrimaryPress();
            else playSecondaryPress();
          }
          onPointerDown?.(event);
        }}
        {...rest}
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {loadingLabel ?? children}
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);
