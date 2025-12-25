import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { verifyFedaPayPayment } from "@/lib/payments/fedapay";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transaction } = body;

    if (!transaction || !transaction.id) {
      return NextResponse.json({ error: "Missing transaction" }, { status: 400 });
    }

    // Verify payment
    const isValid = await verifyFedaPayPayment(transaction.id);

    if (!isValid || transaction.status !== "approved") {
      return NextResponse.json({ received: true });
    }

    const supabase = createSupabaseAdminClient();

    // Find payment record using metadata
    const metadata = transaction.metadata || {};
    const transactionId = metadata.transaction_id;

    if (!transactionId) {
      return NextResponse.json({ received: true });
    }

    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .select("*")
      .eq("transaction_id", transactionId)
      .eq("provider", "fedapay")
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
    console.error("FedaPay webhook error:", error);
    return NextResponse.json({ received: true });
  }
}

