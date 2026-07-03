import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// POST - Get user name by invite_code from applications table
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { inviteCode } = body;

    if (!inviteCode) {
      return NextResponse.json(
        { name: null, error: "Инвайт-код не указан" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Find application by invite_code
    const { data, error } = await supabase
      .from("applications")
      .select("name")
      .eq("invite_code", inviteCode.trim())
      .single();

    if (error || !data) {
      console.error("Get user name - not found for code:", inviteCode);
      return NextResponse.json({ name: null });
    }

    return NextResponse.json({ name: data.name });
  } catch (error) {
    console.error("Get user name error:", error);
    return NextResponse.json(
      { name: null, error: "Ошибка при получении имени" },
      { status: 500 }
    );
  }
}
