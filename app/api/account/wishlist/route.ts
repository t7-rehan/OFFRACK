import { NextResponse } from "next/server";
import { productById } from "@/data/products";
import { wishlistMergeSchema, wishlistToggleSchema } from "@/lib/auth/schemas";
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
    .from("wishlist_items")
    .select("product_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ids: (data ?? []).map((row) => row.product_id as string) });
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
  const parsed = wishlistToggleSchema.safeParse(body);
  if (!parsed.success || !productById(parsed.data.productId)) {
    return NextResponse.json({ error: "Valid productId is required." }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("wishlist_items")
    .select("id")
    .eq("user_id", user.id)
    .eq("product_id", parsed.data.productId)
    .maybeSingle();

  if (existing) {
    await supabase.from("wishlist_items").delete().eq("id", existing.id).eq("user_id", user.id);
    return NextResponse.json({ saved: false });
  }

  const { error } = await supabase.from("wishlist_items").insert({
    user_id: user.id,
    product_id: parsed.data.productId,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ saved: true });
}

export async function PUT(request: Request) {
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
  const parsed = wishlistMergeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid wishlist payload." }, { status: 400 });
  }

  const validIds = parsed.data.productIds.filter((id) => Boolean(productById(id)));
  if (validIds.length > 0) {
    await supabase
      .from("wishlist_items")
      .upsert(
        validIds.map((product_id) => ({ user_id: user.id, product_id })),
        { onConflict: "user_id,product_id", ignoreDuplicates: true },
      );
  }

  const { data, error } = await supabase
    .from("wishlist_items")
    .select("product_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ids: (data ?? []).map((row) => row.product_id as string) });
}
