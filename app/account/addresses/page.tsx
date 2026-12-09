"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { Field, FormError } from "@/components/auth/form-fields";
import { addressSchema } from "@/lib/auth/schemas";

type Address = {
  id: string;
  full_name: string;
  phone: string;
  line1: string;
  line2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  is_default: boolean;
};

const emptyForm = {
  full_name: "",
  phone: "",
  line1: "",
  line2: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  is_default: false,
};

export default function AccountAddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const loadAddresses = useCallback(async () => {
    try {
      const res = await fetch("/api/account/addresses");
      const data = await res.json();
      if (res.ok) setAddresses(data.addresses ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/account/addresses")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setAddresses(data.addresses ?? []);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = addressSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check address fields.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to save address.");
        return;
      }
      setForm(emptyForm);
      await loadAddresses();
    } catch {
      setError("Network error while saving address.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadAddresses();
  };

  const handleSetDefault = async (id: string) => {
    await fetch("/api/account/addresses", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await loadAddresses();
  };

  return (
    <AccountShell
      title="Addresses"
      description="Manage your saved shipping addresses."
      activeHref="/account/addresses"
    >
      <div className="space-y-8">
        {loading ? (
          <div className="h-40 animate-pulse rounded-3xl bg-sand" />
        ) : addresses.length === 0 ? (
          <p className="rounded-3xl border border-hairline bg-paper p-6 text-sm text-muted">
            No saved addresses yet. Add one below.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {addresses.map((addr) => (
              <li key={addr.id} className="flex flex-col justify-between rounded-3xl border border-hairline bg-paper p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{addr.full_name}</p>
                    {addr.is_default && (
                      <span className="rounded-full bg-butter px-2.5 py-0.5 text-[11px] font-semibold uppercase">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {addr.line1}
                    {addr.line2 ? `, ${addr.line2}` : ""}
                  </p>
                  {addr.landmark && <p className="text-xs text-muted">Landmark: {addr.landmark}</p>}
                  <p className="text-sm text-muted">
                    {addr.city}, {addr.state} {addr.pincode}
                  </p>
                  <p className="mt-1 text-xs text-muted">{addr.phone}</p>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  {!addr.is_default && (
                    <button
                      type="button"
                      onClick={() => handleSetDefault(addr.id)}
                      className="link-underline text-xs font-medium text-foreground"
                    >
                      Set default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(addr.id)}
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-muted hover:text-tomato"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={handleCreate} noValidate className="space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">Add new address</h2>
          <FormError message={error} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="addr-name"
              label="Full name"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            />
            <Field
              id="addr-phone"
              label="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <div className="sm:col-span-2">
              <Field
                id="addr-line1"
                label="Address line 1"
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
              />
            </div>
            <Field
              id="addr-line2"
              label="Address line 2 (optional)"
              value={form.line2}
              onChange={(e) => setForm({ ...form, line2: e.target.value })}
            />
            <Field
              id="addr-landmark"
              label="Landmark (optional)"
              value={form.landmark}
              onChange={(e) => setForm({ ...form, landmark: e.target.value })}
            />
            <Field
              id="addr-city"
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            <Field
              id="addr-state"
              label="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
            />
            <Field
              id="addr-pincode"
              label="Pincode"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            />
            <Field
              id="addr-country"
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={form.is_default}
              onChange={(e) => setForm({ ...form, is_default: e.target.checked })}
              className="size-4 accent-foreground"
            />
            <span>Set as default shipping address</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-12 items-center rounded-full bg-foreground px-7 text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save address"}
          </button>
        </form>
      </div>
    </AccountShell>
  );
}
