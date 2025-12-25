"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import MeriaStyleNavbar from "@/components/MeriaStyleNavbar";
import MeriaStyleHero from "@/components/MeriaStyleHero";
import StatsSection from "@/components/StatsSection";
import UploadZone from "@/components/UploadZone";
import PhotoChat from "@/components/PhotoChat";
import AuthModal from "@/components/AuthModal";
import StyleSelect from "@/components/StyleSelect";
import CompareSlider from "@/components/CompareSlider";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import PaywallModal from "@/components/PaywallModal";
import { supabase } from "@/lib/supabase/client";
import type { Style, Design } from "@/types";
import { Download, RefreshCw } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<Style | null>(null);
  const [design, setDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [polling, setPolling] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (design && !design.generated_image_url && !polling) {
      setPolling(true);
      const interval = setInterval(async () => {
        const response = await fetch(`/api/design/${design.id}`);
        if (response.ok) {
          const updatedDesign = await response.json();
          setDesign(updatedDesign);
          if (updatedDesign.generated_image_url) {
            setGenerating(false);
            setPolling(false);
            clearInterval(interval);
            if (!updatedDesign.is_unlocked) {
              setShowPaywall(true);
            }
          }
        }
      }, 3000);

      return () => {
        clearInterval(interval);
        setPolling(false);
      };
    }
  }, [design, polling]);

  const handleUpload = async (file: File) => {
    setLoading(true);
    try {
      // Validation côté client
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        alert("Le fichier est trop volumineux. Taille maximale : 10MB");
        setLoading(false);
        return;
      }

      if (!file.type.startsWith("image/")) {
        alert("Veuillez sélectionner un fichier image valide (JPEG, PNG, WebP)");
        setLoading(false);
        return;
      }

      // Créer une URL locale pour la preview immédiate
      const localUrl = URL.createObjectURL(file);
      setImageUrl(localUrl);
      setImageFile(file);
      
      // L'upload vers Cloudinary se fera seulement lors de la génération
    } catch (error: any) {
      console.error("Upload error:", error);
      alert(error.message || "Erreur lors de l'upload. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (!imageFile || !selectedStyle) {
      alert("Veuillez sélectionner un style");
      return;
    }

    setGenerating(true);
    try {
      // Upload vers Cloudinary d'abord
      const formData = new FormData();
      formData.append("file", imageFile);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error("Upload failed");
      }

      const uploadData = await uploadResponse.json();
      const cloudinaryUrl = uploadData.url;

      // Ensuite générer le design
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_url: cloudinaryUrl,
          style: selectedStyle,
          room_type: "salon", // Valeur par défaut, peut être supprimée de l'API plus tard
        }),
      });

      if (!response.ok) {
        throw new Error("Generation failed");
      }

      const data = await response.json();
      setDesign({ ...data, status: "processing" } as any);
    } catch (error) {
      console.error("Generation error:", error);
      alert("Erreur lors de la génération. Veuillez réessayer.");
      setGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!design) return;

    try {
      const response = await fetch(`/api/download?design_id=${design.id}`);
      if (!response.ok) throw new Error("Download failed");

      const data = await response.json();
      window.open(data.download_url, "_blank");
    } catch (error) {
      console.error("Download error:", error);
      alert("Erreur lors du téléchargement");
    }
  };

  const handlePaymentSuccess = () => {
    if (design) {
      setDesign({ ...design, is_unlocked: true });
    }
    setShowPaywall(false);
  };

  // Si l'utilisateur n'est pas connecté, afficher la landing page
  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        <MeriaStyleNavbar />
        <MeriaStyleHero />
        <StatsSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <MeriaStyleNavbar />

      <main className="pt-24">
        <section id="upload-section" className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {!design ? (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                    Transformez votre intérieur
                  </h1>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Téléversez une photo de votre pièce et laissez l'IA créer un design moderne pour vous
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100">
                  <UploadZone
                    onUpload={handleUpload}
                    imageUrl={imageUrl || undefined}
                    loading={loading}
                    onContinue={() => {
                      // Faire défiler vers les options de style
                      const optionsSection = document.getElementById("style-options");
                      if (optionsSection) {
                        optionsSection.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                  />
                </div>

                {imageUrl && (
                  <>
                    <div id="style-options" className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        {/* Menu déroulant de style */}
                        <div className="md:col-span-2">
                          <StyleSelect
                            selected={selectedStyle}
                            onSelect={setSelectedStyle}
                          />
                        </div>
                        
                        {/* Bouton Générer */}
                        <motion.button
                          onClick={handleGenerate}
                          disabled={!selectedStyle || generating}
                          whileHover={!generating && selectedStyle ? { scale: 1.02 } : {}}
                          whileTap={!generating && selectedStyle ? { scale: 0.98 } : {}}
                          className={`
                            w-full px-6 py-3 rounded-xl font-bold text-lg
                            transition-all duration-300
                            ${
                              selectedStyle && !generating
                                ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/50 hover:shadow-orange-500/70"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                            }
                          `}
                        >
                          {generating ? (
                            <span className="flex items-center justify-center gap-2">
                              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Génération...
                            </span>
                          ) : (
                            "Générer"
                          )}
                        </motion.button>
                      </div>
                    </div>
                    
                    {/* Chat pour améliorer la photo */}
                    <PhotoChat
                      imageUrl={imageUrl}
                      onImprove={(prompt) => {
                        // Ici vous pouvez ajouter la logique pour améliorer la photo avec le prompt
                        console.log("Amélioration demandée:", prompt);
                        // Vous pouvez appeler une API ou modifier les paramètres de génération
                      }}
                    />
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {design.generated_image_url ? (
                  <>
                    <CompareSlider
                      beforeImage={design.original_image_url}
                      afterImage={design.generated_image_url}
                      locked={!design.is_unlocked}
                    />
                    <div className="flex gap-4">
                      {!design.is_unlocked && (
                        <button
                          onClick={() => setShowPaywall(true)}
                          className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                        >
                          Débloquer la HD (500 FCFA)
                        </button>
                      )}
                      {design.is_unlocked && (
                        <button
                          onClick={handleDownload}
                          className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                        >
                          <Download className="w-5 h-5" />
                          Télécharger
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setDesign(null);
                          setImageUrl(null);
                          setImageFile(null);
                          setSelectedStyle(null);
                          // Nettoyer les URLs locales
                          if (imageUrl && imageUrl.startsWith("blob:")) {
                            URL.revokeObjectURL(imageUrl);
                          }
                        }}
                        className="px-6 py-3 border-2 border-gray-200 text-black rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                      >
                        <RefreshCw className="w-5 h-5" />
                        Nouveau
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <LoadingSkeleton />
                    <p className="text-center text-gray-600">
                      Génération en cours... Cela peut prendre quelques minutes.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <PaywallModal
        isOpen={showPaywall}
        onClose={() => setShowPaywall(false)}
        designId={design?.id || ""}
        onPaymentSuccess={handlePaymentSuccess}
      />
      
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

