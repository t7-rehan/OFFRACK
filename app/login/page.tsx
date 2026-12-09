"use client";

import Link from "next/link";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import {
  AuthNotConfigured,
  Field,
  FormError,
  OtpInput,
  PasswordField,
} from "@/components/auth/form-fields";
import { emailPasswordLoginSchema, phoneSchema, verifyOtpSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";
import { getMissingAuthRequirements, isSupabaseConfigured } from "@/lib/supabase/config";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/account";
  const reason = searchParams.get("reason");
  const urlError = searchParams.get("error");

  const configured = isSupabaseConfigured();
  const missing = getMissingAuthRequirements();

  const [mode, setMode] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+91");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [resendSeconds, setResendSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(
    reason === "session_expired"
      ? "Your session expired. Please sign in again."
      : urlError && urlError !== "not_configured"
        ? urlError
        : null,
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setTimeout(() => setResendSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendSeconds]);

  if (!configured) {
    return <AuthNotConfigured missing={missing} />;
  }

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = emailPasswordLoginSchema.safeParse({ email, password });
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
      const { error } = await supabase.auth.signInWithPassword(parsed.data);
      if (error) {
        setFormError(error.message);
        return;
      }
      router.push(nextPath.startsWith("/") ? nextPath : "/account");
      router.refresh();
    } catch {
      setFormError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e?: FormEvent) => {
    e?.preventDefault();
    if (resendSeconds > 0 && otpSent) return;
    setFormError(null);
    setFieldErrors({});

    const parsed = phoneSchema.safeParse({ phone });
    if (!parsed.success) {
      setFieldErrors({ phone: parsed.error.issues[0]?.message ?? "Invalid phone number." });
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({ phone: parsed.data.phone });
      if (error) {
        if (error.status === 429 || error.message.toLowerCase().includes("rate")) {
          setFormError("Too many OTP requests. Please wait a moment before trying again.");
        } else {
          setFormError(error.message);
        }
        return;
      }
      setPhone(parsed.data.phone);
      setOtpSent(true);
      setResendSeconds(30);
    } catch {
      setFormError("Unable to send verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = verifyOtpSchema.safeParse({ phone, token: otp });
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
      const { error } = await supabase.auth.verifyOtp({
        phone: parsed.data.phone,
        token: parsed.data.token,
        type: "sms",
      });
      if (error) {
        setFormError(error.message);
        return;
      }
      router.push(nextPath.startsWith("/") ? nextPath : "/account");
      router.refresh();
    } catch {
      setFormError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setFormError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) setFormError(error.message);
    } catch {
      setFormError("Unable to start Google sign-in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
      <div className="grid grid-cols-2 gap-2 rounded-full border border-hairline bg-cloud p-1">
        <button
          type="button"
          onClick={() => {
            setMode("email");
            setFormError(null);
          }}
          className={`h-10 rounded-full text-sm font-medium transition-colors ${
            mode === "email" ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          }`}
        >
          Email
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("phone");
            setFormError(null);
          }}
          className={`h-10 rounded-full text-sm font-medium transition-colors ${
            mode === "phone" ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          }`}
        >
          Phone OTP
        </button>
      </div>

      <FormError message={formError} />

      {mode === "email" ? (
        <form onSubmit={handleEmailLogin} noValidate className="space-y-4">
          <Field
            id="login-email"
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            placeholder="you@example.com"
          />
          <PasswordField
            id="login-password"
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
          />
          <div className="flex justify-end">
            <Link href="/forgot-password" className="link-underline text-xs font-medium text-muted hover:text-foreground">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      ) : !otpSent ? (
        <form onSubmit={handleSendOtp} noValidate className="space-y-4">
          <Field
            id="login-phone"
            label="Mobile number"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            hint="Defaults to +91 (India). Enter 10 digits or full E.164 number."
            error={fieldErrors.phone}
            placeholder="+919876543210"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {loading ? "Sending code..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} noValidate className="space-y-4">
          <p className="text-sm text-muted">
            Code sent to <strong className="text-foreground">{phone}</strong>
          </p>
          <OtpInput value={otp} onChange={setOtp} disabled={loading} error={fieldErrors.token} />
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify & sign in"}
          </button>
          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              disabled={resendSeconds > 0 || loading}
              onClick={() => handleSendOtp()}
              className="link-underline text-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : "Resend OTP"}
            </button>
            <button
              type="button"
              onClick={() => {
                setOtpSent(false);
                setOtp("");
                setResendSeconds(0);
              }}
              className="link-underline text-muted hover:text-foreground"
            >
              Change number
            </button>
          </div>
        </form>
      )}

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-hairline" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-paper px-3 text-muted">or</span>
        </div>
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={handleGoogleLogin}
        className="flex h-12 w-full items-center justify-center rounded-full border border-hairline bg-paper text-sm font-medium transition-colors hover:border-foreground disabled:opacity-50"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-muted">
        New to OFFRACK?{" "}
        <Link href="/signup" className="link-underline font-medium text-foreground">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sign in" }]} />
      </div>

      <PageHeading
        title="Sign in"
        eyebrow="Account"
        description="Access your saved addresses, order history, and support requests."
      />

      <div className="container-x py-10 md:py-14">
        <Suspense fallback={<div className="mx-auto h-72 max-w-md animate-pulse rounded-3xl bg-sand" />}>
          <LoginFormContent />
        </Suspense>
      </div>
    </main>
  );
}
