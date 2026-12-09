"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order support");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.includes("@") || message.trim().length < 10) {
      setError("Please enter your name, a valid email address, and a message of at least 10 characters.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-hairline bg-cloud p-8">
        <div className="flex items-center gap-2 text-cobalt">
          <CheckCircle2 className="size-5" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase">Prototype Submission</span>
        </div>
        <h2 className="text-display-s mt-3">Message recorded locally.</h2>
        <p className="mt-2 text-sm text-muted">
          Thanks, {name}. This is a prototype contact form—no external email was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-5 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-display-s">Send a message</h2>
        <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold">Prototype form</span>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl border border-tomato/40 bg-tomato/10 px-4 py-3 text-sm text-foreground">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-xs font-semibold tracking-wider text-muted uppercase">
            Name
          </label>
          <input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="text-xs font-semibold tracking-wider text-muted uppercase">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="text-xs font-semibold tracking-wider text-muted uppercase">
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
        >
          <option>Order support</option>
          <option>Sizing &amp; fit</option>
          <option>Press &amp; editorial</option>
          <option>General</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="text-xs font-semibold tracking-wider text-muted uppercase">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className="mt-2 w-full rounded-2xl border border-hairline bg-background p-4 text-base md:text-sm"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
      >
        Submit (prototype)
      </button>
    </form>
  );
}
