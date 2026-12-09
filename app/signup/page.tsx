"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { AuthNotConfigured, Field, FormError, PasswordField } from "@/components/auth/form-fields";
import { emailSignupSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";
import { getMissingAuthRequirements, isSupabaseConfigured } from "@/lib/supabase/config";

export default function SignupPage() {
  const configured = isSupabaseConfigured();
  const missing = getMissingAuthRequirements();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = emailSignupSchema.safeParse({ fullName, email, password });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? "form");
        errs[key] = issue.message;
      });
      setFieldErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: { full_name: parsed.data.fullName },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
        },
      });
      if (error) {
        setFormError(error.message);
        return;
      }
      setSuccess(true);
    } catch {
      setFormError("Unable to create account right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Create account" }]} />
      </div>

      <PageHeading
        title="Create account"
        eyebrow="Account"
        description="Save shipping addresses, track orders, and manage support requests."
      />

      <div className="container-x py-10 md:py-14">
        {!configured ? (
          <div className="mx-auto max-w-lg">
            <AuthNotConfigured missing={missing} />
          </div>
        ) : success ? (
          <div className="mx-auto max-w-md rounded-3xl border border-hairline bg-paper p-8">
            <div className="flex items-center gap-2 text-cobalt">
              <CheckCircle2 className="size-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">Verify your email</span>
            </div>
            <h2 className="text-display-s mt-3">Check your inbox.</h2>
            <p className="mt-2 text-sm text-muted">
              We sent a verification link to <strong className="text-foreground">{email}</strong>. Confirm your email to
              finish activating your account.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
            >
              Back to sign in
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSignup}
            noValidate
            className="mx-auto max-w-md space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8"
          >
            <FormError message={formError} />
            <Field
              id="signup-name"
              label="Full name"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={fieldErrors.fullName}
              placeholder="Aarav Mehta"
            />
            <Field
              id="signup-email"
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldErrors.email}
              placeholder="you@example.com"
            />
            <PasswordField
              id="signup-password"
              label="Password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              hint="Minimum 8 characters"
              error={fieldErrors.password}
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
            <p className="pt-2 text-center text-sm text-muted">
              Already have an account?{" "}
              <Link href="/login" className="link-underline font-medium text-foreground">
                Sign in
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
