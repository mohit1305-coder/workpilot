"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bot,
  Building2,
  Calendar,
  Database,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { Badge } from "@/components/ui/badge";
import { cn, getInitials } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  phaseBadge?: string;
}

const ACTIVE_NAV: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/employees", label: "AI Employees", icon: Bot },
  { href: "/dashboard/settings", label: "Business Profile", icon: Settings },
];

const ROADMAP_NAV: NavItem[] = [
  { href: "/dashboard#phase-roadmap", label: "Conversations & Chat", icon: MessageSquare, phaseBadge: "Phase 2" },
  { href: "/dashboard#phase-roadmap", label: "Knowledge Base (RAG)", icon: Database, phaseBadge: "Phase 3" },
  { href: "/dashboard#phase-roadmap", label: "Customers & CRM", icon: Users, phaseBadge: "Phase 3" },
  { href: "/dashboard#phase-roadmap", label: "Appointments", icon: Calendar, phaseBadge: "Phase 4" },
  { href: "/dashboard#phase-roadmap", label: "Automations & Voice", icon: Workflow, phaseBadge: "Phase 5" },
];

export function DashboardShell({
  organizationName,
  industryLabel,
  planCode,
  userName,
  userEmail,
  roleLabel,
  emailVerified,
  isSuperAdmin,
  children,
}: {
  organizationName: string;
  industryLabel: string;
  planCode: string;
  userName: string;
  userEmail: string;
  roleLabel: string;
  emailVerified: boolean;
  isSuperAdmin: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast({ type: "info", title: "Signed out" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-950 text-slate-200">
      <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
        <Link href="/dashboard" onClick={() => setSidebarOpen(false)}>
          <BrandLogo dark size="sm" />
        </Link>
        <button
          type="button"
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-slate-800/80 px-4 py-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-900/90 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
            <Building2 className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {organizationName}
            </p>
            <p className="truncate text-[11px] text-slate-400">{industryLabel}</p>
          </div>
          <Badge variant="indigo" className="border-indigo-500/30 bg-indigo-500/20 text-[10px] text-indigo-200">
            {planCode}
          </Badge>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div>
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Workspace (Phase 1)
          </p>
          <ul className="mt-2 space-y-1">
            {ACTIVE_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "wp-gradient-bg text-white shadow-sm shadow-indigo-600/30"
                        : "text-slate-300 hover:bg-slate-900 hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Upcoming Modules
          </p>
          <ul className="mt-2 space-y-1">
            {ROADMAP_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-900/60 hover:text-slate-200"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                      {item.phaseBadge}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {isSuperAdmin ? (
          <div>
            <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Platform Admin
            </p>
            <Link
              href="/admin"
              className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-amber-300 hover:bg-slate-900"
            >
              <ShieldCheck className="h-4 w-4" />
              Super Admin Console
            </Link>
          </div>
        ) : null}
      </nav>

      <div className="border-t border-slate-800/80 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
              {getInitials(userName)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{userName}</p>
              <p className="truncate text-[11px] text-slate-400">{roleLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-semibold text-slate-900">{organizationName}</p>
              <p className="text-xs text-slate-500">{userEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!emailVerified ? (
              <Badge variant="warning">Email Unverified</Badge>
            ) : (
              <Badge variant="success">Verified Account</Badge>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
