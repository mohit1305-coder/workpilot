import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <BrandLogo />
      <h1 className="mt-8 text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        The WorkPilot page you requested does not exist or has moved.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="wp-gradient-bg rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
        <Link
          href="/dashboard"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
        >
          Open Dashboard
        </Link>
      </div>
    </div>
  );
}
