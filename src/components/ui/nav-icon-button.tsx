"use client";

import { ArrowLeft, type LucideIcon } from "lucide-react";
import { forwardRef } from "react";

import { playSecondaryPress } from "~/lib/sound";
import { cn } from "~/lib/utils";

const styles =
  "border-border bg-card text-card-foreground focus-ring inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 shadow transition-all hover:scale-105 active:scale-95";

export type NavIconButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label"
> & {
  "aria-label": string;
  icon?: LucideIcon;
};

export const NavIconButton = forwardRef<HTMLButtonElement, NavIconButtonProps>(
  function NavIconButton(
    { icon: Icon = ArrowLeft, className, onPointerDown, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        onPointerDown={(event) => {
          playSecondaryPress();
          onPointerDown?.(event);
        }}
        className={cn(styles, className)}
        {...rest}
      >
        <Icon className="h-5 w-5" />
      </button>
    );
  },
);
