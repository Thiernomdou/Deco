import type { PaymentInitiateRequest } from "@/types";

const FEDAPAY_API_URL = "https://api.fedapay.com/v1";

interface FedaPayInitiateResponse {
  transaction: {
    id: string;
    status: string;
    payment_url: string;
  };
}

export const initiateFedaPayPayment = async (
  request: PaymentInitiateRequest,
  amount: number,
  transactionId: string
): Promise<string> => {
  const response = await fetch(`${FEDAPAY_API_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.FEDAPAY_API_KEY}`,
    },
    body: JSON.stringify({
      description: "Architecte-IA Africa - Design HD",
      amount: amount,
      currency: {
        iso: "XOF",
      },
      callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/webhook/fedapay`,
      customer: {
        firstname: "Client",
        lastname: "",
        email: "",
        phone_number: {
          number: request.phone_number,
        },
      },
      metadata: {
        transaction_id: transactionId,
        design_id: request.design_id,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to initiate FedaPay payment");
  }

  const data: FedaPayInitiateResponse = await response.json();

  return data.transaction.payment_url;
};

export const verifyFedaPayPayment = async (
  transactionId: string
): Promise<boolean> => {
  const response = await fetch(`${FEDAPAY_API_URL}/transactions/${transactionId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.FEDAPAY_API_KEY}`,
    },
  });

  if (!response.ok) {
    return false;
  }

  const data = await response.json();
  return data.transaction.status === "approved";
};

