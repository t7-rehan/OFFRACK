import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { formatINR } from "@/data/products";
import { createClient } from "@/lib/supabase/server";

const SIX_STEPS = [
  { key: "placed", label: "Placed" },
  { key: "confirmed", label: "Confirmed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
] as const;

type OrderEventRow = {
  id: string;
  status: string;
  note: string | null;
  created_at: string;
};

type OrderItemRow = {
  id: string;
  product_id: string;
  name: string;
  image: string;
  size: string;
  colour: string;
  qty: number;
  unit_price_inr: number;
};

type OrderDetailRow = {
  id: string;
  status: string;
  payment_status: string;
  total_inr: number;
  address_snapshot: {
    full_name?: string;
    phone?: string;
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  tracking_number: string | null;
  courier: string | null;
  estimated_delivery: string | null;
  created_at: string;
  order_items: OrderItemRow[];
  order_events: OrderEventRow[];
};

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  if (!supabase) notFound();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) notFound();

  const { data } = await supabase
    .from("orders")
    .select("*, order_items(*), order_events(*)")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  const order = data as OrderDetailRow | null;
  if (!order) notFound();

  const eventsByStatus = new Map<string, OrderEventRow>();
  for (const ev of [...(order.order_events ?? [])].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  )) {
    eventsByStatus.set(ev.status, ev);
  }

  const isTerminalOverride = order.status === "cancelled" || order.status === "returned";

  return (
    <AccountShell
      title={`Order ${order.id.slice(0, 8)}`}
      description={`Placed on ${new Date(order.created_at).toLocaleDateString("en-IN")}`}
      activeHref="/account/orders"
    >
      <div className="space-y-8">
        <Link
          href="/account/orders"
          className="link-underline inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to orders
        </Link>

        {/* 6-step tracking timeline driven strictly by order_events & tracking data */}
        <section className="rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-display-s">Order tracking</h2>
            <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold uppercase">
              {order.status.replace(/_/g, " ")}
            </span>
          </div>

          {order.tracking_number || order.courier || order.estimated_delivery ? (
            <div className="mt-4 flex flex-wrap gap-6 border-y border-hairline py-3 text-xs text-muted">
              {order.courier && (
                <span>
                  Courier: <strong className="text-foreground">{order.courier}</strong>
                </span>
              )}
              {order.tracking_number && (
                <span>
                  Tracking #: <strong className="text-foreground tabular-nums">{order.tracking_number}</strong>
                </span>
              )}
              {order.estimated_delivery && (
                <span>
                  Estimated delivery:{" "}
                  <strong className="text-foreground">
                    {new Date(order.estimated_delivery).toLocaleDateString("en-IN")}
                  </strong>
                </span>
              )}
            </div>
          ) : null}

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SIX_STEPS.map((step) => {
              const event = eventsByStatus.get(step.key);
              const reached = Boolean(event);
              return (
                <li
                  key={step.key}
                  className={`rounded-2xl border p-4 ${
                    reached ? "border-foreground bg-cloud" : "border-hairline bg-paper opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase">{step.label}</span>
                    {reached && (
                      <span className="flex size-5 items-center justify-center rounded-full bg-butter text-foreground">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] text-muted">
                    {event ? new Date(event.created_at).toLocaleDateString("en-IN") : "Pending"}
                  </p>
                  {event?.note && <p className="mt-1 text-xs text-foreground">{event.note}</p>}
                </li>
              );
            })}
          </ol>

          {isTerminalOverride && (
            <p className="mt-4 rounded-2xl border border-tomato/40 bg-tomato/10 px-4 py-3 text-xs font-medium">
              Status updated to <strong>{order.status}</strong>
              {eventsByStatus.get(order.status)?.note ? `: ${eventsByStatus.get(order.status)?.note}` : "."}
            </p>
          )}
        </section>

        <div className="grid gap-6 md:grid-cols-12">
          <section className="rounded-3xl border border-hairline bg-paper p-6 md:col-span-7">
            <h2 className="text-display-s">Items</h2>
            <ul className="mt-4 divide-y divide-hairline">
              {order.order_items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Image src={item.image} alt={item.name} fill sizes="56px" className="object-contain md:object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="text-caption text-muted">
                      {item.colour} / {item.size} × {item.qty}
                    </p>
                  </div>
                  <p className="text-sm font-medium tabular-nums">
                    {formatINR(item.unit_price_inr * item.qty)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-hairline pt-4 font-semibold">
              <span>Total</span>
              <span className="tabular-nums">{formatINR(order.total_inr)}</span>
            </div>
          </section>

          <section className="rounded-3xl border border-hairline bg-paper p-6 md:col-span-5">
            <h2 className="text-display-s">Shipping address</h2>
            <div className="mt-4 space-y-1 text-sm text-muted">
              <p className="font-medium text-foreground">{order.address_snapshot?.full_name}</p>
              <p>
                {order.address_snapshot?.line1}
                {order.address_snapshot?.line2 ? `, ${order.address_snapshot.line2}` : ""}
              </p>
              <p>
                {order.address_snapshot?.city}, {order.address_snapshot?.state} {order.address_snapshot?.pincode}
              </p>
              <p>{order.address_snapshot?.country}</p>
              <p className="pt-1 text-xs">{order.address_snapshot?.phone}</p>
            </div>
          </section>
        </div>
      </div>
    </AccountShell>
  );
}
