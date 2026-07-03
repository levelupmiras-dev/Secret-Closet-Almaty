import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// POST - Find user name from the most recently used invite code
export async function POST() {
  try {
    const supabase = await createClient();

    // Find all applications where code was used, ordered by created_at
    const { data, error } = await supabase
      .from("applications")
      .select("name, invite_code, created_at")
      .eq("code_used", true)
      .eq("status", "approved")
      .not("invite_code", "is", null)
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("DB error:", error);
      return NextResponse.json({ name: null, inviteCode: null });
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ name: null, inviteCode: null });
    }

    const user = data[0];
    return NextResponse.json({ 
      name: user.name,
      inviteCode: user.invite_code 
    });
  } catch (error) {
    console.error("Fix user name error:", error);
    return NextResponse.json(
      { name: null, inviteCode: null, error: "Ошибка" },
      { status: 500 }
    );
  }
}
