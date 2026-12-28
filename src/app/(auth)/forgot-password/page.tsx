"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    setPreviewUrl(null);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Unable to process request.");
        return;
      }

      setMessage(json.data.message);
      if (json.data.previewUrl) {
        setPreviewUrl(json.data.previewUrl);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="border-slate-200/90 shadow-md">
      <CardHeader>
        <CardTitle className="text-2xl">Forgot your password?</CardTitle>
        <CardDescription>
          Enter your work email and we will generate a secure password reset link.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {message ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-950">
              <div className="flex items-center gap-2 font-semibold">
                <MailCheck className="h-4 w-4 text-indigo-600" />
                Reset Request Processed
              </div>
              <p className="mt-1 text-xs">{message}</p>
              {previewUrl ? (
                <div className="mt-3 border-t border-indigo-200 pt-2">
                  <p className="text-[11px] font-semibold uppercase text-indigo-700">
                    Local Dev Preview Link (SMTP Unconfigured)
                  </p>
                  <Link
                    href={previewUrl.replace(/^https?:\/\/[^/]+/, "")}
                    className="mt-1 block break-all text-xs font-medium text-indigo-700 underline"
                  >
                    {previewUrl}
                  </Link>
                </div>
              ) : null}
            </div>
            <Link
              href="/login"
              className="block text-center text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">Registered Email</Label>
              <Input
                id="forgot-email"
                type="email"
                required
                placeholder="you@business.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Reset Link...
                </>
              ) : (
                "Send Reset Instructions"
              )}
            </Button>

            <p className="text-center text-sm text-slate-600">
              Remembered it?{" "}
              <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
                Back to Sign In
              </Link>
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
