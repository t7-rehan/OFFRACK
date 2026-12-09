"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { AuthNotConfigured, Field, FormError } from "@/components/auth/form-fields";
import { forgotPasswordSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";
import { getMissingAuthRequirements, isSupabaseConfigured } from "@/lib/supabase/config";

export default function ForgotPasswordPage() {
  const configured = isSupabaseConfigured();
  const missing = getMissingAuthRequirements();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | undefined>();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setEmailError(undefined);

    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setEmailError(parsed.error.issues[0]?.message);
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      });
      if (error) {
        setFormError(error.message);
        return;
      }
      setSent(true);
    } catch {
      setFormError("Unable to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sign in", href: "/login" }, { label: "Reset password" }]} />
      </div>

      <PageHeading
        title="Reset password"
        eyebrow="Account Recovery"
        description="Enter your account email and we will send a password reset link."
      />

      <div className="container-x py-10 md:py-14">
        {!configured ? (
          <div className="mx-auto max-w-lg">
            <AuthNotConfigured missing={missing} />
          </div>
        ) : sent ? (
          <div className="mx-auto max-w-md rounded-3xl border border-hairline bg-paper p-8">
            <div className="flex items-center gap-2 text-cobalt">
              <CheckCircle2 className="size-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">Reset link sent</span>
            </div>
            <p className="mt-3 text-sm text-muted">
              If an account exists for <strong className="text-foreground">{email}</strong>, a reset link is on its way.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
            >
              Return to sign in
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-md space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8"
          >
            <FormError message={formError} />
            <Field
              id="forgot-email"
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
              placeholder="you@example.com"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send reset link"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
