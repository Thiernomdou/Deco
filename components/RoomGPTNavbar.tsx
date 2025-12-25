"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Home } from "lucide-react";

export default function RoomGPTNavbar() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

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

  return (
    <nav className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-[#2563eb]" />
            <span className="text-xl font-semibold text-[#1e3a8a]">
              Architecte-IA Africa
              <sup className="text-xs ml-1">™</sup>
            </span>
          </div>

          {/* Bouton Se connecter */}
          {!user && (
            <button
              onClick={() => router.push("/auth")}
              className="px-6 py-2.5 bg-[#2563eb] text-white rounded-lg font-medium hover:bg-[#1d4ed8] transition-colors text-sm"
            >
              Se connecter
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

