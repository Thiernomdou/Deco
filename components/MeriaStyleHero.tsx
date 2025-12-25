"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import AuthModal from "@/components/AuthModal";

export default function MeriaStyleHero() {
  const router = useRouter();
  const [showAfter, setShowAfter] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Animation automatique qui alterne entre avant et après
  useEffect(() => {
    const interval = setInterval(() => {
      setShowAfter((prev) => !prev);
    }, 2500); // Change toutes les 2.5 secondes pour plus de dynamisme

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Dégradé de fond subtil */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-purple-50/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Partie gauche - Texte */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge de bienvenue */}
            <p className="text-sm text-gray-500 font-medium">
              Bienvenue sur Kivio
            </p>

            {/* Titre principal */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
              Transformez votre
              <br />
              intérieur en toute
              <br />
              <span className="text-orange-500">simplicité</span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
              Visualisez la transformation de votre pièce avec l'IA. 
              Créez un compte et commencez à redécorer dès aujourd'hui.
            </p>

            {/* Boutons CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-8 py-4 bg-orange-500 text-white rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors shadow-lg"
              >
                Je commence à transformer
              </button>
              <button
                onClick={() => {
                  document
                    .getElementById("upload-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 bg-white text-orange-500 border-2 border-orange-500 rounded-lg font-semibold text-lg hover:bg-orange-50 transition-colors"
              >
                Je découvre les produits
              </button>
            </div>
          </motion.div>

          {/* Partie droite - Téléphone avec avant/après */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Symboles flottants de décoration - Style crypto */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-20 -left-10 w-32 h-32 bg-orange-400 rounded-full opacity-30 blur-3xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-20 -right-10 w-40 h-40 bg-purple-400 rounded-full opacity-30 blur-3xl"
            />

            {/* Téléphone avec avant/après */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative z-10"
            >
              {/* Cadre du téléphone */}
              <div className="relative w-[320px] h-[640px] mx-auto">
                {/* Ombre du téléphone */}
                <div className="absolute inset-0 bg-gray-900 rounded-[3rem] shadow-2xl" />
                <div className="absolute -inset-4 bg-gray-900/20 rounded-[3.5rem] blur-2xl" />
                
                {/* Écran du téléphone */}
                <div className="absolute inset-[8px] bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Barre de statut */}
                  <div className="absolute top-0 left-0 right-0 h-12 bg-white flex items-center justify-between px-6 text-xs font-medium text-gray-900 z-20">
                    <span>17:50</span>
                    <div className="flex items-center gap-1">
                      <div className="w-1 h-1 bg-gray-900 rounded-full" />
                      <div className="w-1 h-1 bg-gray-900 rounded-full" />
                      <div className="w-1 h-1 bg-gray-900 rounded-full" />
                    </div>
                    <span>5G</span>
                    <span>75%</span>
                  </div>

                  {/* Contenu de l'écran - Image avant/après avec animation dynamique */}
                  <div className="absolute inset-0 pt-12 overflow-hidden bg-white">
                    {/* Ligne de séparation verticale bleue animée */}
                    <motion.div
                      animate={{
                        opacity: showAfter ? 0.3 : 1,
                        scaleX: showAfter ? 0.5 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-1/2 top-0 bottom-0 w-1 bg-blue-500 z-10 transform -translate-x-1/2 shadow-lg shadow-blue-500/50"
                    />
                    
                    {/* Animation dynamique entre AVANT et APRÈS */}
                    <AnimatePresence mode="wait">
                      {!showAfter ? (
                        // Partie AVANT (gauche de l'image)
                        <motion.div
                          key="before"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0 flex flex-col items-center justify-center"
                        >
                          <div 
                            className="w-full h-full bg-cover bg-no-repeat relative"
                            style={{
                              backgroundImage: "url('/bedroom-before-after.jpg')",
                              backgroundPosition: "left center",
                              backgroundSize: "200% auto",
                            }}
                          >
                            <div className="absolute inset-0 flex items-center justify-center z-30">
                              <div className="bg-black/70 text-white px-4 py-2 rounded-lg">
                                <p className="text-sm font-bold uppercase tracking-wide">
                                  AVANT
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        // Partie APRÈS (droite de l'image)
                        <motion.div
                          key="after"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0 flex flex-col items-center justify-center"
                        >
                          <div 
                            className="w-full h-full bg-cover bg-no-repeat relative"
                            style={{
                              backgroundImage: "url('/bedroom-before-after.jpg')",
                              backgroundPosition: "right center",
                              backgroundSize: "200% auto",
                            }}
                          >
                            <div className="absolute inset-0 flex items-center justify-center z-30">
                              <div className="bg-black/70 text-white px-4 py-2 rounded-lg">
                                <p className="text-sm font-bold uppercase tracking-wide">
                                  APRÈS
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Modale d'authentification */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          // La page sera rafraîchie automatiquement
        }}
      />
    </div>
  );
}

