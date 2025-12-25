"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock } from "lucide-react";
import type { PaymentInitiateRequest } from "@/types";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  designId: string;
  onPaymentSuccess: () => void;
}

const PAYMENT_METHODS = [
  { value: "wave", label: "Wave", emoji: "💳" },
  { value: "orange_money", label: "Orange Money", emoji: "🟠" },
  { value: "mtn_momo", label: "MTN MoMo", emoji: "📱" },
  { value: "moov_flooz", label: "Moov Flooz", emoji: "💙" },
];

export default function PaywallModal({
  isOpen,
  onClose,
  designId,
  onPaymentSuccess,
}: PaywallModalProps) {
  const [provider, setProvider] = useState<"cinetpay" | "fedapay">("cinetpay");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    if (!paymentMethod || !phoneNumber) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const request: PaymentInitiateRequest = {
        design_id: designId,
        provider,
        payment_method: paymentMethod as any,
        phone_number: phoneNumber,
      };

      const response = await fetch("/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Échec du paiement");
      }

      // Redirect to payment URL
      window.location.href = data.payment_url;
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Lock className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold text-black">
                    Débloquer le design HD
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">
                    Prix: <span className="font-semibold text-black">500 FCFA</span>
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Fournisseur de paiement
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setProvider("cinetpay")}
                      className={`flex-1 px-4 py-2 rounded-lg border-2 transition-colors ${
                        provider === "cinetpay"
                          ? "border-primary bg-primary/10"
                          : "border-gray-200"
                      }`}
                    >
                      CinetPay
                    </button>
                    <button
                      onClick={() => setProvider("fedapay")}
                      className={`flex-1 px-4 py-2 rounded-lg border-2 transition-colors ${
                        provider === "fedapay"
                          ? "border-primary bg-primary/10"
                          : "border-gray-200"
                      }`}
                    >
                      FedaPay
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Méthode de paiement
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method.value}
                        onClick={() => setPaymentMethod(method.value)}
                        className={`p-3 rounded-lg border-2 transition-colors text-sm ${
                          paymentMethod === method.value
                            ? "border-primary bg-primary/10"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="mr-2">{method.emoji}</span>
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    Numéro de téléphone
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+221 XX XXX XX XX"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Traitement..." : "Payer 500 FCFA"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

