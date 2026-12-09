import { NextResponse } from "next/server";
import { effectivePrice, primaryImage, productById } from "@/data/products";
import { createOrderSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Authentication not configured." }, { status: 503 });
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Sign in to save orders to your account." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid order payload." },
      { status: 400 },
    );
  }

  const resolvedItems: Array<{
    product_id: string;
    name: string;
    image: string;
    size: string;
    colour: string;
    qty: number;
    unit_price_inr: number;
  }> = [];

  let totalInr = 0;

  for (const item of parsed.data.items) {
    const product = productById(item.productId);
    if (!product) {
      return NextResponse.json({ error: `Product "${item.productId}" not found.` }, { status: 400 });
    }
    const unitPrice = effectivePrice(product);
    totalInr += unitPrice * item.qty;
    resolvedItems.push({
      product_id: product.id,
      name: product.name,
      image: primaryImage(product),
      size: item.size,
      colour: item.colour,
      qty: item.qty,
      unit_price_inr: unitPrice,
    });
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      status: "placed",
      payment_status: "pending",
      total_inr: totalInr,
      address_snapshot: parsed.data.address,
    })
    .select("*")
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: orderError?.message ?? "Unable to create order." }, { status: 500 });
  }

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(resolvedItems.map((it) => ({ ...it, order_id: order.id })));

  if (itemsError) {
    return NextResponse.json({ error: itemsError.message }, { status: 500 });
  }

  await supabase.from("order_events").insert({
    order_id: order.id,
    status: "placed",
    note: "Order placed",
  });

  if (parsed.data.saveAddress) {
    await supabase.from("addresses").insert({
      user_id: user.id,
      ...parsed.data.address,
      line2: parsed.data.address.line2 || null,
      landmark: parsed.data.address.landmark || null,
      is_default: false,
    });
  }

  return NextResponse.json({ order }, { status: 201 });
}
