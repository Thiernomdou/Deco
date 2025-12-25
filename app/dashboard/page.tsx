"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase/client";
import type { Design } from "@/types";
import { Download, RefreshCw, Image as ImageIcon } from "lucide-react";
import CompareSlider from "@/components/CompareSlider";
import PaywallModal from "@/components/PaywallModal";

export default function Dashboard() {
  const router = useRouter();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    const fetchDesigns = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth");
        return;
      }

      const { data, error } = await supabase
        .from("designs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching designs:", error);
      } else {
        setDesigns(data || []);
      }

      setLoading(false);
    };

    fetchDesigns();
  }, [router]);

  const handleDownload = async (design: Design) => {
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
    if (selectedDesign) {
      setDesigns(
        designs.map((d) =>
          d.id === selectedDesign.id ? { ...d, is_unlocked: true } : d
        )
      );
      setSelectedDesign({ ...selectedDesign, is_unlocked: true });
    }
    setShowPaywall(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-black mb-8">Mes Designs</h1>

          {designs.length === 0 ? (
            <div className="text-center py-16">
              <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Aucun design pour le moment</p>
              <button
                onClick={() => router.push("/")}
                className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors"
              >
                Créer mon premier design
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {designs.map((design) => (
                <div
                  key={design.id}
                  className="border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {design.generated_image_url ? (
                    <div className="aspect-square relative">
                      <img
                        src={design.generated_image_url}
                        alt="Design"
                        className={`w-full h-full object-cover ${
                          !design.is_unlocked ? "blur-[15px]" : ""
                        }`}
                      />
                      {!design.is_unlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <div className="bg-white/90 px-4 py-2 rounded-lg text-center">
                            <p className="text-xs font-semibold text-black">
                              Verrouillé
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-square bg-gray-200 flex items-center justify-center">
                      <div className="text-center">
                        <RefreshCw className="w-8 h-8 text-gray-400 mx-auto mb-2 animate-spin" />
                        <p className="text-sm text-gray-600">En cours...</p>
                      </div>
                    </div>
                  )}

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-600 uppercase">
                        {design.room_type}
                      </span>
                      <span className="text-xs font-medium text-gray-600">
                        {design.style}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {design.generated_image_url && (
                        <>
                          {design.is_unlocked ? (
                            <button
                              onClick={() => handleDownload(design)}
                              className="flex-1 px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Télécharger
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedDesign(design);
                                setShowPaywall(true);
                              }}
                              className="flex-1 px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-dark transition-colors"
                            >
                              Débloquer (500 FCFA)
                            </button>
                          )}
                        </>
                      )}
                      <button
                        onClick={() => {
                          setSelectedDesign(design);
                          router.push(`/?design=${design.id}`);
                        }}
                        className="px-4 py-2 border-2 border-gray-200 text-black text-sm rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Voir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedDesign && (
        <PaywallModal
          isOpen={showPaywall}
          onClose={() => setShowPaywall(false)}
          designId={selectedDesign.id}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

