"use client";

import { motion } from "framer-motion";
import type { Style } from "@/types";

interface ThemePickerProps {
  selected: Style | null;
  onSelect: (style: Style) => void;
}

const themes: { value: Style; label: string; emoji: string; gradient: string }[] = [
  { value: "moderne", label: "Moderne", emoji: "✨", gradient: "from-blue-500 to-purple-600" },
  { value: "luxe", label: "Luxe", emoji: "👑", gradient: "from-yellow-400 to-orange-500" },
  { value: "scandinave", label: "Scandinave", emoji: "❄️", gradient: "from-gray-100 to-blue-100" },
  { value: "industriel", label: "Industriel", emoji: "🏭", gradient: "from-gray-600 to-gray-800" },
  { value: "minimaliste", label: "Minimaliste", emoji: "⚪", gradient: "from-white to-gray-200" },
  { value: "bohemien", label: "Bohémien", emoji: "🌺", gradient: "from-pink-400 to-orange-400" },
  { value: "afro-chic", label: "Afro-Chic", emoji: "🌍", gradient: "from-green-500 to-yellow-500" },
  { value: "bureau", label: "Bureau", emoji: "💼", gradient: "from-indigo-500 to-blue-600" },
];

export default function ThemePicker({ selected, onSelect }: ThemePickerProps) {
  return (
    <div className="w-full">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Choisissez un style
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {themes.map((theme) => (
          <motion.button
            key={theme.value}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(theme.value)}
            className={`
              relative p-6 rounded-xl border-2 transition-all overflow-hidden
              ${
                selected === theme.value
                  ? "border-orange-500 shadow-lg shadow-orange-500/30"
                  : "border-gray-200 hover:border-orange-300 hover:shadow-md"
              }
            `}
          >
            {/* Gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-10 ${selected === theme.value ? 'opacity-20' : ''}`} />
            
            <div className="relative z-10">
              <div className="text-4xl mb-3 flex justify-center">{theme.emoji}</div>
              <div className={`text-sm font-semibold ${selected === theme.value ? 'text-orange-600' : 'text-gray-700'}`}>
                {theme.label}
              </div>
            </div>
            
            {/* Checkmark when selected */}
            {selected === theme.value && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

