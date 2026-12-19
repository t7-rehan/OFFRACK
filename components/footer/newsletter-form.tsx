"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setStatus(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "done" : "error");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4 max-w-md">
      <label htmlFor="newsletter-email" className="text-[13px] text-muted">
        Email address
      </label>
      <div className="mt-2 flex min-w-0 gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={status === "error"}
          aria-describedby="newsletter-status"
          className="h-12 w-0 min-w-0 flex-1 rounded-full border border-foreground/30 bg-background px-4 text-base md:text-[15px] placeholder:text-muted focus:border-foreground"
        />
        <button
          type="submit"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-butter px-4 text-sm font-semibold transition-colors hover:bg-foreground hover:text-background"
        >
          Sign up <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p id="newsletter-status" role="status" className="mt-2 min-h-5 text-[13px] text-foreground/70">
        {status === "done" && "You're on the list."}
        {status === "error" && "Enter a valid email address."}
      </p>
    </form>
  );
}
