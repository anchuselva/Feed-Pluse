import * as React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "danger" | "secondary";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[0.68rem] font-bold tracking-wide transition-all duration-300",
        {
          "border-cyan-300/20 bg-cyan-300/10 text-cyan-700 dark:text-cyan-200": variant === "default",
          "border-emerald-300/20 bg-emerald-300/10 text-emerald-700 dark:text-emerald-200": variant === "success",
          "border-amber-300/20 bg-amber-300/10 text-amber-700 dark:text-amber-200": variant === "warning",
          "border-rose-300/20 bg-rose-300/10 text-rose-700 dark:text-rose-200": variant === "danger",
          "border-slate-300/20 bg-slate-300/10 text-slate-700 dark:text-slate-300": variant === "secondary",
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
