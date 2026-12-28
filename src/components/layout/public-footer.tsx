import Link from "next/link";
import { BrandLogo } from "./brand-logo";

export function PublicFooter() {
  return (
    <footer className="wp-navy-surface border-t border-slate-800 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-400">
              Your AI Employees. Working 24/7. Built in India for clinics, coaching
              institutes, and growing SMB teams.
            </p>
            <p className="text-xs text-slate-500">
              Launch focus: Noida & Greater Noida • Hindi & English ready
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/features" className="hover:text-white">
                  AI Employee Features
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-white">
                  Industry Solutions
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white">
                  Start Free Trial
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  About WorkPilot
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Book a Demo / Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Customer Sign In
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="hover:text-white">
                  Reset Password
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Trust & Legal</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
              <p className="text-xs font-medium text-indigo-300">
                Privacy-by-Design Multi-Tenancy
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tenant-isolated storage with strict role-based controls and non-diagnosis
                safety rules for healthcare workspaces.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} WorkPilot Technologies. All rights reserved.</p>
          <p>Made for Indian SMBs • English & Hindi Supported</p>
        </div>
      </div>
    </footer>
  );
}
