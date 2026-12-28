import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const initialError =
    params.error === "google_not_configured"
      ? "Google OAuth is optional and not configured in this environment. Sign in with your email and password."
      : null;

  return <LoginForm initialError={initialError} />;
}
