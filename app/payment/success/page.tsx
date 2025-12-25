"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentSuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-black mb-4">
          Paiement réussi !
        </h1>
        <p className="text-gray-600 mb-6">
          Votre design a été débloqué. Vous pouvez maintenant le télécharger en
          haute définition.
        </p>
        <p className="text-sm text-gray-500">
          Redirection vers le dashboard dans {countdown} seconde
          {countdown !== 1 ? "s" : ""}...
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="mt-6 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors"
        >
          Aller au dashboard
        </button>
      </motion.div>
    </div>
  );
}

