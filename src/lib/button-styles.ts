import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonVariants = VariantProps<typeof buttonVariants>;

/**
 * buttonVariants() only concatenates class names; wrapping it in cn() (tailwind-merge)
 * is what lets `extra` override conflicting variant classes such as bg-primary.
 */
const buttonClass = (variants: ButtonVariants, extra?: string) => cn(buttonVariants(variants), extra);

const cta = "h-12 rounded-xl px-5.5 text-[15px]";

// max-sm:hidden: below 640px the CV button moves into the full-screen menu to keep the bar compact.
export const navCta = buttonClass({}, "ml-1 h-11 rounded-[10px] px-4.5 text-sm font-semibold max-sm:hidden");
export const iconButton = buttonClass({ variant: "outline", size: "icon" }, "rounded-full");
export const ctaInk = buttonClass({ size: "lg" }, `${cta} bg-ink font-semibold text-ink-foreground hover:bg-ink/90`);
export const ctaOutline = buttonClass({ variant: "outline", size: "lg" }, `${cta} bg-card font-medium`);
export const ctaLight = buttonClass({ size: "lg" }, `${cta} bg-white font-semibold text-ink hover:bg-white/90`);
export const ctaLightOutline = buttonClass(
  { variant: "outline", size: "lg" },
  `${cta} border-white/30 bg-transparent font-medium text-inherit hover:bg-white/10 hover:text-inherit`,
);
