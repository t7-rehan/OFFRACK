"use client";

import { useState, type FormEvent } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { useUser } from "@/components/auth/auth-provider";
import { FormError, PasswordField } from "@/components/auth/form-fields";
import { resetPasswordSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";

export default function AccountSettingsPage() {
  const { configured, signOut } = useUser();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);

    const parsed = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check password fields.");
      return;
    }
    if (!configured) return;

    setSaving(true);
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.updateUser({ password: parsed.data.password });
      if (err) {
        setError(err.message);
        return;
      }
      setPassword("");
      setConfirmPassword("");
      setSaved(true);
    } catch {
      setError("Unable to update password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AccountShell
      title="Settings"
      description="Security, password updates, and session management."
      activeHref="/account/settings"
    >
      <div className="max-w-xl space-y-8">
        <form onSubmit={handlePasswordChange} noValidate className="space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">Update password</h2>
          <FormError message={error} />
          {saved && (
            <p role="status" className="rounded-2xl bg-butter/40 px-4 py-3 text-sm font-medium">
              Password updated.
            </p>
          )}
          <PasswordField
            id="settings-password"
            label="New password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordField
            id="settings-confirm"
            label="Confirm new password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update password"}
          </button>
        </form>

        <div className="rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">Session</h2>
          <p className="mt-2 text-sm text-muted">
            Sign out of your account on this device and clear your session cookies.
          </p>
          <button
            type="button"
            onClick={signOut}
            className="mt-5 inline-flex h-11 items-center rounded-full border border-hairline bg-paper px-6 text-sm font-medium transition-colors hover:border-foreground"
          >
            Sign out
          </button>
        </div>
      </div>
    </AccountShell>
  );
}
