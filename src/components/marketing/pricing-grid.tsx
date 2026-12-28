import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PLAN_CATALOG, formatInrFromPaise } from "@/lib/plans";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PricingGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {PLAN_CATALOG.map((plan) => (
        <div
          key={plan.code}
          className={cn(
            "relative flex flex-col rounded-2xl border p-6 transition-all",
            plan.highlighted
              ? "border-indigo-500 bg-slate-950 text-white shadow-xl shadow-indigo-900/20"
              : "border-slate-200 bg-white text-slate-900 shadow-xs hover:border-slate-300"
          )}
        >
          {plan.highlighted ? (
            <Badge
              variant="indigo"
              className="mb-4 w-fit border-indigo-400/40 bg-indigo-500/20 text-indigo-200"
            >
              Most Popular for SMBs
            </Badge>
          ) : (
            <Badge variant="default" className="mb-4 w-fit">
              {plan.code}
            </Badge>
          )}

          <h3 className="text-xl font-bold">{plan.name}</h3>
          <p
            className={cn(
              "mt-1 text-xs",
              plan.highlighted ? "text-slate-300" : "text-slate-500"
            )}
          >
            {plan.tagline}
          </p>

          <div className="mt-5 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight">
              {formatInrFromPaise(plan.priceInrPaise)}
            </span>
            <span
              className={cn(
                "text-sm",
                plan.highlighted ? "text-slate-400" : "text-slate-500"
              )}
            >
              / month
            </span>
          </div>

          <p
            className={cn(
              "mt-3 text-xs leading-relaxed",
              plan.highlighted ? "text-slate-300" : "text-slate-600"
            )}
          >
            {plan.description}
          </p>

          <ul className="mt-6 flex-1 space-y-2.5 text-sm">
            {plan.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <Check
                  className={cn(
                    "mt-0.5 h-4 w-4 shrink-0",
                    plan.highlighted ? "text-indigo-400" : "text-indigo-600"
                  )}
                />
                <span
                  className={cn(
                    "text-xs leading-relaxed",
                    plan.highlighted ? "text-slate-200" : "text-slate-700"
                  )}
                >
                  {feat}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/register"
            className={cn(
              "mt-6 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-all",
              plan.highlighted
                ? "wp-gradient-bg text-white shadow-md shadow-indigo-500/30 hover:opacity-95"
                : "border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
            )}
          >
            {plan.priceInrPaise === 0 ? "Start Free" : `Choose ${plan.name}`}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ))}
    </div>
  );
}
