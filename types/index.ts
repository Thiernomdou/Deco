export type RoomType = "salon" | "chambre" | "cuisine";
export type Style = "moderne" | "luxe" | "bureau" | "afro-chic" | "scandinave" | "industriel" | "minimaliste" | "bohemien";

export interface Design {
  id: string;
  user_id: string;
  original_image_url: string;
  generated_image_url: string | null;
  style: Style;
  room_type: RoomType;
  is_unlocked: boolean;
  payment_status: "pending" | "paid" | "failed";
  created_at: string;
}

export interface Payment {
  id: string;
  design_id: string;
  provider: "cinetpay" | "fedapay";
  transaction_id: string | null;
  amount: number;
  status: "pending" | "completed" | "failed";
  created_at: string;
}

export interface PaymentInitiateRequest {
  design_id: string;
  provider: "cinetpay" | "fedapay";
  payment_method: "wave" | "orange_money" | "mtn_momo" | "moov_flooz";
  phone_number: string;
}

export interface GenerateRequest {
  image_url: string;
  style: Style;
  room_type: RoomType;
}

