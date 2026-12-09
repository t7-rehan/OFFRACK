"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { AuthNotConfigured, FormError, PasswordField } from "@/components/auth/form-fields";
import { resetPasswordSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";
import { getMissingAuthRequirements, isSupabaseConfigured } from "@/lib/supabase/config";

export default function ResetPasswordPage() {
  const configured = isSupabaseConfigured();
  const missing = getMissingAuthRequirements();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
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
      const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
      if (error) {
        setFormError(error.message);
        return;
      }
      setDone(true);
    } catch {
      setFormError("Unable to update password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Update password" }]} />
      </div>

      <PageHeading title="Set new password" eyebrow="Account Recovery" />

      <div className="container-x py-10 md:py-14">
        {!configured ? (
          <div className="mx-auto max-w-lg">
            <AuthNotConfigured missing={missing} />
          </div>
        ) : done ? (
          <div className="mx-auto max-w-md rounded-3xl border border-hairline bg-paper p-8">
            <div className="flex items-center gap-2 text-cobalt">
              <CheckCircle2 className="size-5" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">Password updated</span>
            </div>
            <p className="mt-3 text-sm text-muted">Your password has been updated.</p>
            <Link
              href="/account"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
            >
              Go to account
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-md space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8"
          >
            <FormError message={formError} />
            <PasswordField
              id="new-password"
              label="New password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password}
            />
            <PasswordField
              id="confirm-password"
              label="Confirm password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={fieldErrors.confirmPassword}
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update password"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
