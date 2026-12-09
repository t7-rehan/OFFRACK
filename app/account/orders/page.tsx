import Link from "next/link";
import { AccountShell } from "@/components/account/account-shell";
import { formatINR } from "@/data/products";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Orders | OFFRACK",
};

type OrderRow = {
  id: string;
  status: string;
  payment_status: string;
  total_inr: number;
  tracking_number: string | null;
  courier: string | null;
  estimated_delivery: string | null;
  created_at: string;
  order_items: Array<{
    id: string;
    name: string;
    size: string;
    colour: string;
    qty: number;
    unit_price_inr: number;
  }>;
};

export default async function AccountOrdersPage() {
  const supabase = await createClient();
  let orders: OrderRow[] = [];

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      orders = (data as OrderRow[] | null) ?? [];
    }
  }

  return (
    <AccountShell
      title="Orders"
      description="Track your placed orders, items, and status updates."
      activeHref="/account/orders"
    >
      {orders.length === 0 ? (
        <div className="rounded-3xl border border-hairline bg-paper p-8">
          <p className="text-display-s">No orders yet.</p>
          <p className="mt-2 text-sm text-muted">
            When you place an order while signed in, it will appear here with tracking and status history.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background"
          >
            Shop the rack
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-3xl border border-hairline bg-paper p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <div>
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="link-underline text-xs font-semibold tracking-wider text-foreground uppercase"
                  >
                    Order {order.id.slice(0, 8)}
                  </Link>
                  <p className="mt-0.5 text-sm text-muted">
                    {new Date(order.created_at).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold uppercase">
                    {order.status.replace(/_/g, " ")}
                  </span>
                  <span className="text-base font-semibold tabular-nums">{formatINR(order.total_inr)}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {order.order_items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-4">
                    <span>
                      {item.name} ({item.colour} / {item.size}) × {item.qty}
                    </span>
                    <span className="tabular-nums">{formatINR(item.unit_price_inr * item.qty)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
                {order.tracking_number ? (
                  <p className="text-xs text-muted">
                    Tracking: {order.courier ? `${order.courier} · ` : ""}
                    {order.tracking_number}
                  </p>
                ) : (
                  <span className="text-xs text-muted">Tracking updates appear once dispatched</span>
                )}
                <Link href={`/account/orders/${order.id}`} className="link-underline text-xs font-medium">
                  View tracking &amp; details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AccountShell>
  );
}
