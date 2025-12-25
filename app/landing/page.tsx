"use client";

import MeriaStyleNavbar from "@/components/MeriaStyleNavbar";
import MeriaStyleHero from "@/components/MeriaStyleHero";
import StatsSection from "@/components/StatsSection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <MeriaStyleNavbar />
      <MeriaStyleHero />
      <StatsSection />
    </div>
  );
}

