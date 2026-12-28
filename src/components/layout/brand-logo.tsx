import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  dark = false,
  size = "md",
}: {
  dark?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={cn(
          "wp-gradient-bg inline-flex items-center justify-center rounded-xl text-white shadow-sm shadow-indigo-500/30",
          size === "sm" ? "h-8 w-8" : "h-9 w-9"
        )}
      >
        <Sparkles className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
      </span>
      <span
        className={cn(
          "font-bold tracking-tight",
          size === "sm" ? "text-base" : "text-lg",
          dark ? "text-white" : "text-slate-900"
        )}
      >
        WorkPilot
      </span>
    </span>
  );
}
