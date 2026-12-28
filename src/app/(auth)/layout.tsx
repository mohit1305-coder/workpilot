import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-12">
      <div className="wp-navy-surface wp-grid-pattern hidden flex-col justify-between p-10 text-white lg:col-span-5 lg:flex">
        <div>
          <Link href="/">
            <BrandLogo dark />
          </Link>
        </div>

        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-200">
            <ShieldCheck className="h-4 w-4" />
            Multi-Tenant AI Workforce Platform
          </p>
          <h2 className="text-3xl font-bold leading-tight">
            Your AI Employees. Working 24/7.
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Onboard your clinic, coaching academy, or SMB in minutes with Hindi &
            English AI assistants that qualify leads, book slots, and escalate safely.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-slate-200">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Strict tenant data isolation & role-based access
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Default AI Receptionist auto-configured at onboarding
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Free plan to test before upgrading via Razorpay
            </li>
          </ul>
        </div>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} WorkPilot • Built for Indian SMBs
        </p>
      </div>

      <div className="flex flex-col justify-center bg-slate-50/70 px-4 py-12 sm:px-6 lg:col-span-7 lg:px-12">
        <div className="mb-8 flex justify-center lg:hidden">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>
        <div className="mx-auto w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
