"use client";

import { useRef, useState, type InputHTMLAttributes } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function Field({ id, label, hint, error, className = "", ...props }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold tracking-wider text-muted uppercase">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`mt-2 h-12 w-full rounded-2xl border bg-background px-4 text-base md:text-sm transition-colors outline-none focus-visible:border-foreground ${
          error ? "border-tomato" : "border-hairline"
        } ${className}`}
        {...props}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-tomato">
          {error}
        </p>
      )}
    </div>
  );
}

type PasswordFieldProps = Omit<FieldProps, "type">;

export function PasswordField({ id, label, hint, error, className = "", ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold tracking-wider text-muted uppercase">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={`h-12 w-full rounded-2xl border bg-background pr-12 pl-4 text-base md:text-sm transition-colors outline-none focus-visible:border-foreground ${
            error ? "border-tomato" : "border-hairline"
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand hover:text-foreground"
        >
          {visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
        </button>
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-tomato">
          {error}
        </p>
      )}
    </div>
  );
}

type OtpInputProps = {
  value: string;
  onChange: (next: string) => void;
  length?: number;
  disabled?: boolean;
  error?: string;
};

export function OtpInput({ value, onChange, length = 6, disabled = false, error }: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? "");

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = digits.map((d, i) => (i === index ? "" : d)).join("");
      onChange(next);
      return;
    }

    if (clean.length > 1) {
      const pasted = clean.slice(0, length);
      onChange(pasted);
      const focusIdx = Math.min(pasted.length, length - 1);
      inputsRef.current[focusIdx]?.focus();
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = clean;
    onChange(nextDigits.join(""));
    if (index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  return (
    <div>
      <span className="block text-xs font-semibold tracking-wider text-muted uppercase">
        Verification code
      </span>
      <div className="mt-2 flex gap-1.5 sm:gap-2" role="group" aria-label="6-digit verification code">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={length}
            disabled={disabled}
            value={digit}
            aria-label={`Digit ${index + 1} of ${length}`}
            onChange={(e) => handleDigitChange(index, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[index] && index > 0) {
                inputsRef.current[index - 1]?.focus();
              }
            }}
            className={`h-12 w-10 sm:w-11 rounded-2xl border bg-background text-center text-base font-semibold tabular-nums transition-colors outline-none focus-visible:border-foreground ${
              error ? "border-tomato" : "border-hairline"
            }`}
          />
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-tomato">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-2xl border border-tomato/40 bg-tomato/10 px-4 py-3 text-sm text-foreground"
    >
      <AlertCircle className="mt-0.5 size-4 shrink-0 text-tomato" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export function AuthNotConfigured({ missing }: { missing: string[] }) {
  return (
    <div
      role="status"
      className="rounded-3xl border border-hairline bg-cloud p-6 md:p-8"
    >
      <span className="inline-block rounded-full bg-butter px-3 py-1 text-xs font-semibold tracking-wider uppercase">
        Authentication not configured
      </span>
      <h2 className="text-display-s mt-4">Supabase Auth is not connected yet.</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        To enable real sign-in, OTP verification, Google OAuth, and protected account data, configure the required
        environment variables and provider credentials:
      </p>
      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs font-medium text-foreground">
        {missing.map((envName) => (
          <li key={envName}>
            <code>{envName}</code> (missing in environment)
          </li>
        ))}
        <li>
          <code>SUPABASE_SERVICE_ROLE_KEY</code> (server-only, for admin operations)
        </li>
        <li>Google OAuth Client ID &amp; Secret (configured in Supabase Auth Providers)</li>
        <li>SMS Provider credentials (configured in Supabase Auth Providers for Phone OTP)</li>
      </ul>
    </div>
  );
}
