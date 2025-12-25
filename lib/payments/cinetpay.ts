import type { PaymentInitiateRequest } from "@/types";

const CINETPAY_API_URL = "https://api.cinetpay.com/v2";

interface CinetPayInitiateResponse {
  code: string;
  message: string;
  data: {
    payment_url: string;
    payment_token: string;
  };
}

export const initiateCinetPayPayment = async (
  request: PaymentInitiateRequest,
  amount: number,
  transactionId: string
): Promise<string> => {
  const response = await fetch(`${CINETPAY_API_URL}/payment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.CINETPAY_API_KEY}`,
    },
    body: JSON.stringify({
      site_id: process.env.CINETPAY_SITE_ID,
      transaction_id: transactionId,
      amount: amount,
      currency: "XOF",
      description: "Architecte-IA Africa - Design HD",
      customer_name: "Client",
      customer_phone: request.phone_number,
      payment_method: request.payment_method,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
      notify_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/webhook/cinetpay`,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to initiate CinetPay payment");
  }

  const data: CinetPayInitiateResponse = await response.json();

  if (data.code !== "201") {
    throw new Error(data.message || "Payment initiation failed");
  }

  return data.data.payment_url;
};

export const verifyCinetPayPayment = async (
  transactionId: string
): Promise<boolean> => {
  const response = await fetch(
    `${CINETPAY_API_URL}/payment/check?transaction_id=${transactionId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.CINETPAY_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    return false;
  }

  const data = await response.json();
  return data.code === "00" && data.data.status === "ACCEPTED";
};

