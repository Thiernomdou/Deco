"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function RoomGPTHero() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    // Rediriger vers la page d'authentification
    // Vous pouvez aussi implémenter directement l'auth Google ici
    router.push("/auth");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-white relative overflow-hidden flex items-center justify-center">
      {/* Dégradé de fond subtil */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-purple-50/30 to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 py-12">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gray-100 rounded-full">
            <span className="text-sm text-gray-600">
              Plus de{" "}
              <span className="font-semibold text-[#2563eb]">
                2 millions d'utilisateurs
              </span>{" "}
              ont utilisé Architecte-IA Africa jusqu'à présent.
            </span>
          </div>

          {/* Titre principal */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-gray-800">
            Transformez votre{" "}
            <span className="text-[#2563eb]">chambre</span> en quelques secondes
          </h1>

          {/* Texte explicatif */}
          <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            Connectez-vous ci-dessous avec Google pour créer un compte gratuit et
            redécorer votre chambre dès aujourd'hui. Vous bénéficierez d'
            <span className="font-semibold text-gray-700">une génération gratuite</span>.
          </p>

          {/* Bouton Google */}
          <button
            onClick={handleGoogleSignIn}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {/* Logo Google */}
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-gray-700 font-medium">
              Se connecter avec Google
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

