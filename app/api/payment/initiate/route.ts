import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { initiateCinetPayPayment } from "@/lib/payments/cinetpay";
import { initiateFedaPayPayment } from "@/lib/payments/fedapay";
import type { PaymentInitiateRequest } from "@/types";

const AMOUNT = 500; // 500 FCFA

export async function POST(request: NextRequest) {
  try {
    const supabase = createSupabaseAdminClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body: PaymentInitiateRequest = await request.json();
    const { design_id, provider, payment_method, phone_number } = body;

    // Verify design belongs to user
    const { data: design, error: designError } = await supabase
      .from("designs")
      .select("*")
      .eq("id", design_id)
      .eq("user_id", user.id)
      .single();

    if (designError || !design) {
      return NextResponse.json({ error: "Design not found" }, { status: 404 });
    }

    if (design.is_unlocked) {
      return NextResponse.json(
        { error: "Design already unlocked" },
        { status: 400 }
      );
    }

    // Generate transaction ID
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create payment record
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .insert({
        design_id,
        provider,
        transaction_id: transactionId,
        amount: AMOUNT,
        status: "pending",
      })
      .select()
      .single();

    if (paymentError || !payment) {
      return NextResponse.json(
        { error: "Failed to create payment" },
        { status: 500 }
      );
    }

    // Initiate payment with provider
    let paymentUrl: string;
    try {
      if (provider === "cinetpay") {
        paymentUrl = await initiateCinetPayPayment(
          body,
          AMOUNT,
          transactionId
        );
      } else {
        paymentUrl = await initiateFedaPayPayment(body, AMOUNT, transactionId);
      }
    } catch (error) {
      console.error("Payment initiation error:", error);
      return NextResponse.json(
        { error: "Failed to initiate payment" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      payment_url: paymentUrl,
      payment_id: payment.id,
    });
  } catch (error) {
    console.error("Payment initiate error:", error);
    return NextResponse.json(
      { error: "Failed to initiate payment" },
      { status: 500 }
    );
  }
}

