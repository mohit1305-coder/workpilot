"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function LoginForm({ initialError }: { initialError?: string | null }) {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(initialError ?? null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Sign in failed.");
        return;
      }

      toast({
        type: "success",
        title: "Welcome back",
        description: `Signed in as ${json.data.user.email}`,
      });
      router.push(json.data.nextPath || "/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-slate-200/90 shadow-md">
      <CardHeader>
        <CardTitle className="text-2xl">Sign in to WorkPilot</CardTitle>
        <CardDescription>
          Access your AI Employees, business workspace, and operations dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error ? (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
              {error}
            </div>
          ) : null}

          <div className="space-y-1.5">
            <Label htmlFor="login-email">Work Email</Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@business.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="login-password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                Sign In
              </>
            )}
          </Button>
        </form>

        <div className="mt-5">
          <div className="relative flex items-center justify-center">
            <span className="w-full border-t border-slate-200" />
            <span className="bg-white px-3 text-[11px] font-medium text-slate-400 uppercase">
              Optional OAuth
            </span>
            <span className="w-full border-t border-slate-200" />
          </div>
          <a
            href="/api/auth/google"
            className="mt-4 flex h-10 w-full items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Continue with Google (When Configured)
          </a>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to WorkPilot?{" "}
          <Link href="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
            Create free workspace
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
