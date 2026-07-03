import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// POST - Check if invite code is valid (exists, not used)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code || code.length !== 6) {
      return NextResponse.json(
        { valid: false, error: "Код должен содержать 6 цифр" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Find application with this invite code
    const { data, error } = await supabase
      .from("applications")
      .select("id, name, status, invite_code, code_used")
      .eq("invite_code", code)
      .eq("status", "approved")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { valid: false, error: "Код не найден или недействителен" },
        { status: 200 }
      );
    }

    // Check if code already used
    if (data.code_used) {
      return NextResponse.json(
        { valid: false, error: "Код уже использован" },
        { status: 200 }
      );
    }

    // Code is valid and not used
    return NextResponse.json({
      valid: true,
      applicationId: data.id,
      name: data.name,
    });
  } catch (error) {
    console.error("Check invite code error:", error);
    return NextResponse.json(
      { valid: false, error: "Ошибка при проверке кода" },
      { status: 500 }
    );
  }
}

// PUT - Mark invite code as used (called after successful registration)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { code } = body;

    if (!code) {
      return NextResponse.json(
        { success: false, error: "Код не указан" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Mark code as used
    const { error } = await supabase
      .from("applications")
      .update({ code_used: true, updated_at: new Date().toISOString() })
      .eq("invite_code", code)
      .eq("status", "approved")
      .eq("code_used", false);

    if (error) {
      console.error("Mark code used error:", error);
      return NextResponse.json(
        { success: false, error: "Ошибка при обновлении кода" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Mark code used error:", error);
    return NextResponse.json(
      { success: false, error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
