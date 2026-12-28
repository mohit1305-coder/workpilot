"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function VerifyEmailClient({ token }: { token: string }) {
  const [status, setStatus] = React.useState<"loading" | "success" | "error">(
    token ? "loading" : "error"
  );
  const [message, setMessage] = React.useState(
    token ? "Verifying your email address..." : "Missing verification token in link."
  );

  React.useEffect(() => {
    if (!token) return;
    let active = true;

    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!active) return;
        if (ok && json.ok) {
          setStatus("success");
          setMessage("Your email address is verified.");
        } else {
          setStatus("error");
          setMessage(json.error || "Verification link is invalid or expired.");
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
        setMessage("Unable to verify email due to a network error.");
      });

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <Card className="border-slate-200/90 shadow-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Email Verification</CardTitle>
        <CardDescription>WorkPilot Account Confirmation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        {status === "loading" ? (
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-indigo-600" />
        ) : status === "success" ? (
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        ) : (
          <XCircle className="mx-auto h-10 w-10 text-rose-600" />
        )}

        <p className="text-sm text-slate-700">{message}</p>

        <div className="pt-2">
          <Link
            href="/onboarding"
            className="wp-gradient-bg inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-semibold text-white"
          >
            Go to Workspace
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
