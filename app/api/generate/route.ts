import { NextRequest, NextResponse } from "next/server";
import { generateDesign } from "@/lib/replicate";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { GenerateRequest } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const supabase = createSupabaseAdminClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body: GenerateRequest = await request.json();
    const { image_url, style, room_type } = body;

    if (!image_url || !style || !room_type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create design record
    const { data: design, error: designError } = await supabase
      .from("designs")
      .insert({
        user_id: user.id,
        original_image_url: image_url,
        style,
        room_type,
        payment_status: "pending",
        is_unlocked: false,
      })
      .select()
      .single();

    if (designError || !design) {
      return NextResponse.json(
        { error: "Failed to create design record" },
        { status: 500 }
      );
    }

    // Generate design asynchronously
    generateDesign(image_url, style)
      .then(async (generatedUrl) => {
        await supabase
          .from("designs")
          .update({ generated_image_url: generatedUrl })
          .eq("id", design.id);
      })
      .catch(async (error) => {
        console.error("Generation error:", error);
        await supabase
          .from("designs")
          .update({ payment_status: "failed" })
          .eq("id", design.id);
      });

    return NextResponse.json({
      design_id: design.id,
      status: "processing",
    });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "Failed to start generation" },
      { status: 500 }
    );
  }
}

