import { NextResponse } from "next/server";
import { supportRequestSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Authentication not configured." }, { status: 503 });
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("support_requests")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ requests: data ?? [] });
}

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
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = supportRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid support request." },
      { status: 400 },
    );
  }

  if (parsed.data.order_id) {
    const { data: ownedOrder } = await supabase
      .from("orders")
      .select("id")
      .eq("id", parsed.data.order_id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (!ownedOrder) {
      return NextResponse.json({ error: "Order not found for your account." }, { status: 403 });
    }
  }

  const { data, error } = await supabase
    .from("support_requests")
    .insert({
      user_id: user.id,
      order_id: parsed.data.order_id || null,
      category: parsed.data.category,
      subject: parsed.data.subject,
      description: parsed.data.description,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ request: data }, { status: 201 });
}
