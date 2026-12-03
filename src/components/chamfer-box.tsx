import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ChamferBoxProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  gradient?: string;
  glow?: boolean;
};

export function ChamferBox({
  children,
  className,
  innerClassName,
  gradient = "from-cyber/70 to-magenta/70",
  glow = false,
}: ChamferBoxProps) {
  return (
    <div
      className={cn(
        "clip-chamfer bg-gradient-to-br p-px",
        gradient,
        glow && "drop-shadow-[0_0_18px_rgba(0,240,255,0.25)]",
        className,
      )}
    >
      <div
        className={cn(
          "clip-chamfer h-full w-full bg-panel/95",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
