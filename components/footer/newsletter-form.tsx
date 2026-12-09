"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setStatus(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "done" : "error");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 max-w-md">
      <label htmlFor="newsletter-email" className="text-[13px] text-muted">
        Email address
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={status === "error"}
          aria-describedby="newsletter-status"
          className="h-12 min-w-0 flex-1 rounded-control border border-foreground/30 bg-background px-4 text-base md:text-[15px] placeholder:text-muted focus:border-foreground"
        />
        <button
          type="submit"
          className="h-12 rounded-control bg-foreground px-5 text-[15px] font-medium text-background transition-colors hover:bg-butter hover:text-foreground"
        >
          Sign up
        </button>
      </div>
      <p id="newsletter-status" role="status" className="mt-2 min-h-5 text-[13px] text-foreground/70">
        {status === "done" && "You're on the list."}
        {status === "error" && "Enter a valid email address."}
      </p>
    </form>
  );
}
