import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { verifyCinetPayPayment } from "@/lib/payments/cinetpay";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transaction_id, status } = body;

    if (!transaction_id) {
      return NextResponse.json({ error: "Missing transaction_id" }, { status: 400 });
    }

    // Verify payment
    const isValid = await verifyCinetPayPayment(transaction_id);

    if (!isValid && status !== "ACCEPTED") {
      return NextResponse.json({ received: true });
    }

    const supabase = createSupabaseAdminClient();

    // Find payment record
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .select("*")
      .eq("transaction_id", transaction_id)
      .eq("provider", "cinetpay")
      .single();

    if (paymentError || !payment) {
      return NextResponse.json({ received: true });
    }

    // Update payment status
    await supabase
      .from("payments")
      .update({ status: "completed" })
      .eq("id", payment.id);

    // Unlock design
    await supabase
      .from("designs")
      .update({
        is_unlocked: true,
        payment_status: "paid",
      })
      .eq("id", payment.design_id);

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("CinetPay webhook error:", error);
    return NextResponse.json({ received: true });
  }
}

