import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const search = searchParams.get("search");

    let query = supabase
      .from("expense")
      .select("*")
      .eq("user_id", user.id)
      .order("transaction_date", { ascending: false });

    if (startDate) query = query.gte("transaction_date", startDate);
    if (endDate) query = query.lte("transaction_date", endDate);
    if (search) {
      query = query.or(
        `category.ilike.%${search}%,description.ilike.%${search}%`
      );
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { amount, category, description, transaction_date } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Nominal harus lebih dari 0" },
        { status: 400 }
      );
    }
    if (!category) {
      return NextResponse.json(
        { error: "Kategori wajib diisi" },
        { status: 400 }
      );
    }
    if (!transaction_date) {
      return NextResponse.json(
        { error: "Tanggal wajib diisi" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("expense")
      .insert({
        user_id: user.id,
        amount,
        category,
        description: description || null,
        transaction_date,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
