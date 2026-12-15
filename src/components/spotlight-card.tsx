import type { ComponentProps, MouseEvent } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const SpotlightCard = ({ className, onMouseMove, ...props }: ComponentProps<typeof Card>) => {
  const handle = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    onMouseMove?.(e);
  };
  return <Card onMouseMove={handle} className={cn("spotlight overflow-hidden", className)} {...props} />;
};
