import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const designId = searchParams.get("design_id");

    if (!designId) {
      return NextResponse.json(
        { error: "Missing design_id" },
        { status: 400 }
      );
    }

    const { data: design, error } = await supabase
      .from("designs")
      .select("*")
      .eq("id", designId)
      .eq("user_id", user.id)
      .single();

    if (error || !design) {
      return NextResponse.json({ error: "Design not found" }, { status: 404 });
    }

    if (!design.is_unlocked) {
      return NextResponse.json(
        { error: "Design is locked" },
        { status: 403 }
      );
    }

    if (!design.generated_image_url) {
      return NextResponse.json(
        { error: "Design not ready" },
        { status: 400 }
      );
    }

    return NextResponse.json({ download_url: design.generated_image_url });
  } catch (error) {
    console.error("Download error:", error);
    return NextResponse.json(
      { error: "Failed to get download URL" },
      { status: 500 }
    );
  }
}

