"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AccountShell } from "@/components/account/account-shell";
import { Field, FormError } from "@/components/auth/form-fields";
import { supportRequestSchema } from "@/lib/auth/schemas";

type SupportRequestRow = {
  id: string;
  category: string;
  subject: string;
  description: string;
  created_at: string;
};

export default function AccountSupportPage() {
  const [requests, setRequests] = useState<SupportRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<"order" | "delivery" | "returns" | "sizing" | "account" | "other">("order");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const loadRequests = useCallback(async () => {
    try {
      const res = await fetch("/api/account/support");
      const data = await res.json();
      if (res.ok) setRequests(data.requests ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/account/support")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setRequests(data.requests ?? []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = supportRequestSchema.safeParse({ category, subject, description });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your support request.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/account/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to submit support request.");
        return;
      }
      setSubject("");
      setDescription("");
      await loadRequests();
    } catch {
      setError("Network error while submitting support request.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AccountShell
      title="Support"
      description="Submit a support request linked to your account."
      activeHref="/account/support"
    >
      <div className="space-y-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">New support request</h2>
          <FormError message={error} />

          <div>
            <label htmlFor="support-cat" className="block text-xs font-semibold tracking-wider text-muted uppercase">
              Category
            </label>
            <select
              id="support-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as typeof category)}
              className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
            >
              <option value="order">Order</option>
              <option value="delivery">Delivery</option>
              <option value="returns">Returns</option>
              <option value="sizing">Sizing</option>
              <option value="account">Account</option>
              <option value="other">Other</option>
            </select>
          </div>

          <Field
            id="support-subject"
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary"
          />

          <div>
            <label htmlFor="support-desc" className="block text-xs font-semibold tracking-wider text-muted uppercase">
              Description
            </label>
            <textarea
              id="support-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your request in detail"
              className="mt-2 w-full rounded-2xl border border-hairline bg-background p-4 text-base md:text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {saving ? "Submitting..." : "Submit request"}
          </button>
        </form>

        <div>
          <h2 className="text-display-s mb-4">Previous requests</h2>
          {loading ? (
            <div className="h-32 animate-pulse rounded-3xl bg-sand" />
          ) : requests.length === 0 ? (
            <p className="rounded-3xl border border-hairline bg-paper p-6 text-sm text-muted">
              No support requests submitted yet.
            </p>
          ) : (
            <ul className="space-y-3">
              {requests.map((req) => (
                <li key={req.id} className="rounded-3xl border border-hairline bg-paper p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-sand px-3 py-0.5 text-xs font-semibold uppercase">
                      {req.category}
                    </span>
                    <span className="text-xs text-muted">
                      {new Date(req.created_at).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-3 font-medium">{req.subject}</p>
                  <p className="mt-1 text-sm text-muted">{req.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AccountShell>
  );
}
