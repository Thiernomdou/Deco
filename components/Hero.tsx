"use client";

import { motion } from "framer-motion";
import CompareSlider from "./CompareSlider";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6"
        >
          Redécorez votre intérieur en{" "}
          <span className="text-primary">10 secondes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          Visualisez la transformation de votre pièce avec l'IA. Moins de 1$ (500
          FCFA) par design HD via Mobile Money.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <div className="relative w-full rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-100" style={{ height: "500px" }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-gray-400">Démo: Ajoutez vos images de démonstration ici</p>
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onClick={() => {
            document
              .getElementById("upload-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="px-8 py-4 bg-primary text-white text-lg font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-lg"
        >
          Essayer gratuitement
        </motion.button>
      </div>
    </section>
  );
}

