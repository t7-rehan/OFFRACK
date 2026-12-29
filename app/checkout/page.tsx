"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EmptyState } from "@/components/empty-state";
import { PageHeading } from "@/components/page-heading";
import { FormError } from "@/components/auth/form-fields";
import { useUser } from "@/components/auth/auth-provider";
import { useCart } from "@/components/cart-context";
import { effectivePrice, formatINR, primaryImage, productById } from "@/data/products";

type SavedAddress = {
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

export default function CheckoutPage() {
  const { user, configured } = useUser();
  const { items, subtotal, clear } = useCart();

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("new");
  const [saveAddress, setSaveAddress] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);
  const [guestRef] = useState(() => `PROTO-${Math.floor(100000 + Math.random() * 900000)}`);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
  });

  useEffect(() => {
    if (!user || !configured) return;
    fetch("/api/account/addresses")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list: SavedAddress[] = data?.addresses ?? [];
        setSavedAddresses(list);
        const def = list.find((a) => a.is_default) ?? list[0];
        if (def) setSelectedAddressId(def.id);
      })
      .catch(() => {
        // Keep manual form
      });
  }, [user, configured]);

  const selectedSaved = savedAddresses.find((a) => a.id === selectedAddressId);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (user && configured) {
      const addressPayload = selectedSaved
        ? {
            full_name: selectedSaved.full_name,
            phone: selectedSaved.phone,
            line1: selectedSaved.line1,
            line2: selectedSaved.line2 ?? "",
            landmark: selectedSaved.landmark ?? "",
            city: selectedSaved.city,
            state: selectedSaved.state,
            pincode: selectedSaved.pincode,
            country: selectedSaved.country || "India",
          }
        : {
            full_name: form.fullName,
            phone: form.phone,
            line1: form.address,
            line2: form.line2,
            landmark: "",
            city: form.city,
            state: form.state,
            pincode: form.postalCode,
            country: "India",
          };

      setSubmitting(true);
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: items.map((it) => ({
              productId: it.productId,
              colour: it.colour,
              size: it.size,
              qty: it.qty,
            })),
            address: addressPayload,
            saveAddress: !selectedSaved && saveAddress,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Unable to save order.");
          return;
        }
        setCreatedOrderId(data.order?.id ?? null);
        setSubmitted(true);
        clear();
      } catch {
        setError("Network error while placing order.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Guest checkout (prototype preview, never auto-claimed to an account)
    setSubmitted(true);
    clear();
  };

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag", href: "/bag" }, { label: "Checkout" }]} />
      </div>

      <PageHeading
        title="Checkout"
        eyebrow={user ? "Signed-in Checkout" : "Prototype"}
        description={
          user
            ? "Orders placed while signed in are saved to your account and appear immediately in order history."
            : "This is a prototype checkout flow for guest previewing. No payment is collected or processed."
        }
      />

      <div className="container-x py-5 md:py-14">
        <div
          role="note"
          className="mb-5 flex items-start md:mb-8 gap-3 rounded-2xl border border-foreground/20 bg-butter/40 px-5 py-4 text-sm"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Prototype payment notice:</strong> No real payment is processed and no card details are requested.
            {user
              ? " Your order record will be saved to your account with payment status pending."
              : " Sign in if you want orders saved to your account."}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-3xl border border-hairline bg-paper p-8 md:p-12">
            <div className="flex items-center gap-3 text-cobalt">
              <CheckCircle2 className="size-6" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                {createdOrderId ? "Order Saved" : "Prototype Order Recorded"}
              </span>
            </div>
            <h2 className="text-display-m mt-3">
              Thank you, {selectedSaved?.full_name || form.fullName || "Guest"}.
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted">
              Reference{" "}
              <strong className="text-foreground tabular-nums">
                {createdOrderId ? createdOrderId.slice(0, 8).toUpperCase() : guestRef}
              </strong>{" "}
              {createdOrderId
                ? "has been saved to your account order history."
                : "has been created as a local prototype preview. No payment was processed."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {createdOrderId && (
                <Link
                  href={`/account/orders/${createdOrderId}`}
                  className="inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
                >
                  Track order
                </Link>
              )}
              <Link
                href="/shop"
                className="inline-flex h-12 items-center rounded-full border border-hairline bg-paper px-6 text-sm font-medium"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="Nothing to check out."
            description="Your bag is currently empty. Add a few pieces before checking out."
            actionLabel="Browse the rack"
            actionHref="/shop"
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:gap-10 lg:grid-cols-12">
            <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
              <FormError message={error} />

              {user && savedAddresses.length > 0 && (
                <div className="rounded-3xl border border-hairline bg-paper p-6 md:p-8">
                  <h2 className="text-display-s">Saved addresses</h2>
                  <div className="mt-4 space-y-3">
                    {savedAddresses.map((addr) => (
                      <label
                        key={addr.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                          selectedAddressId === addr.id ? "border-foreground bg-cloud" : "border-hairline"
                        }`}
                      >
                        <input
                          type="radio"
                          name="saved-address"
                          checked={selectedAddressId === addr.id}
                          onChange={() => setSelectedAddressId(addr.id)}
                          className="mt-1 accent-foreground"
                        />
                        <div className="text-sm">
                          <p className="font-medium">
                            {addr.full_name} {addr.is_default && <span className="ml-2 rounded-full bg-butter px-2 py-0.5 text-[10px] font-semibold uppercase">Default</span>}
                          </p>
                          <p className="text-muted">
                            {addr.line1}, {addr.city}, {addr.state} {addr.pincode}
                          </p>
                          <p className="text-xs text-muted">{addr.phone}</p>
                        </div>
                      </label>
                    ))}
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm transition-colors ${
                        selectedAddressId === "new" ? "border-foreground bg-cloud" : "border-hairline"
                      }`}
                    >
                      <input
                        type="radio"
                        name="saved-address"
                        checked={selectedAddressId === "new"}
                        onChange={() => setSelectedAddressId("new")}
                        className="accent-foreground"
                      />
                      <span className="font-medium">Use a different shipping address</span>
                    </label>
                  </div>
                </div>
              )}

              {(!user || selectedAddressId === "new") && (
                <div className="rounded-3xl border border-hairline bg-paper p-6 md:p-8">
                  <h2 className="text-display-s">Shipping details</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-name" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        Full name
                      </label>
                      <input
                        id="checkout-name"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Aarav Mehta"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>

                    {!user && (
                      <div>
                        <label htmlFor="checkout-email" className="text-xs font-semibold tracking-wider text-muted uppercase">
                          Email
                        </label>
                        <input
                          id="checkout-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                        />
                      </div>
                    )}

                    <div className={user ? "sm:col-span-2" : ""}>
                      <label htmlFor="checkout-phone" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        Phone
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-address" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        Street address
                      </label>
                      <input
                        id="checkout-address"
                        required
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="14 Bandra West, Chapel Road"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-city" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        City
                      </label>
                      <input
                        id="checkout-city"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Mumbai"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-state" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        State
                      </label>
                      <input
                        id="checkout-state"
                        required
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        placeholder="Maharashtra"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-pin" className="text-xs font-semibold tracking-wider text-muted uppercase">
                        PIN code
                      </label>
                      <input
                        id="checkout-pin"
                        required
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="400050"
                        className="mt-2 h-12 w-full rounded-2xl border border-hairline bg-background px-4 text-base md:text-sm"
                      />
                    </div>
                  </div>

                  {user && (
                    <label className="mt-4 flex items-center gap-2.5 text-sm">
                      <input
                        type="checkbox"
                        checked={saveAddress}
                        onChange={(e) => setSaveAddress(e.target.checked)}
                        className="size-4 accent-foreground"
                      />
                      <span>Save this address to my account</span>
                    </label>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-14 w-full items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-colors hover:bg-foreground/85 disabled:opacity-50"
              >
                {submitting
                  ? "Placing order..."
                  : user
                    ? "Place order (payment pending)"
                    : "Place prototype order (no payment)"}
              </button>
            </form>

            <aside aria-label="Order summary" className="lg:col-span-5">
              <div className="rounded-3xl border border-hairline bg-cloud p-6 md:p-8">
                <h2 className="text-display-s">Order summary</h2>
                <ul className="mt-5 divide-y divide-hairline">
                  {items.map((line) => {
                    const product = productById(line.productId);
                    if (!product) return null;
                    return (
                      <li key={line.key} className="flex items-center gap-3 py-3.5">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                          <Image src={primaryImage(product)} alt={product.name} fill sizes="64px" className="object-contain md:object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{product.name}</p>
                          <p className="text-caption text-muted">
                            {line.colour} / {line.size} × {line.qty}
                          </p>
                        </div>
                        <p className="text-sm font-medium tabular-nums">
                          {formatINR(effectivePrice(product) * line.qty)}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                <dl className="mt-5 space-y-2 border-t border-hairline pt-4 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Subtotal</dt>
                    <dd className="tabular-nums">{formatINR(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Delivery</dt>
                    <dd className="text-muted">Calculated at dispatch</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-hairline pt-2 text-base font-semibold">
                    <dt>Estimated total</dt>
                    <dd className="tabular-nums">{formatINR(subtotal)}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
