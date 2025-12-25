"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Style } from "@/types";

interface StyleSelectProps {
  selected: Style | null;
  onSelect: (style: Style) => void;
}

const styles: { value: Style; label: string; emoji: string; gradient: string }[] = [
  { value: "moderne", label: "Moderne", emoji: "✨", gradient: "from-blue-500 to-purple-600" },
  { value: "luxe", label: "Luxe", emoji: "👑", gradient: "from-yellow-400 to-orange-500" },
  { value: "scandinave", label: "Scandinave", emoji: "❄️", gradient: "from-gray-100 to-blue-100" },
  { value: "industriel", label: "Industriel", emoji: "🏭", gradient: "from-gray-600 to-gray-800" },
  { value: "minimaliste", label: "Minimaliste", emoji: "⚪", gradient: "from-white to-gray-200" },
  { value: "bohemien", label: "Bohémien", emoji: "🌺", gradient: "from-pink-400 to-orange-400" },
  { value: "afro-chic", label: "Afro-Chic", emoji: "🌍", gradient: "from-green-500 to-yellow-500" },
  { value: "bureau", label: "Bureau", emoji: "💼", gradient: "from-indigo-500 to-blue-600" },
];

export default function StyleSelect({ selected, onSelect }: StyleSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedStyle = styles.find((s) => s.value === selected);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Choisissez un style
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full px-4 py-3 rounded-xl border-2 transition-all
          flex items-center justify-between
          ${
            selected
              ? "border-orange-500 bg-white shadow-md"
              : "border-gray-300 hover:border-orange-400 bg-white"
          }
        `}
      >
        <div className="flex items-center gap-3">
          {selectedStyle ? (
            <>
              <span className="text-2xl">{selectedStyle.emoji}</span>
              <span className="font-medium text-gray-900">{selectedStyle.label}</span>
            </>
          ) : (
            <span className="text-gray-500">Sélectionnez un style...</span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 bg-white rounded-xl border-2 border-gray-200 shadow-xl overflow-hidden"
          >
            <div className="max-h-64 overflow-y-auto">
              {styles.map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => {
                    onSelect(style.value);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full px-4 py-3 flex items-center justify-between
                    transition-colors
                    ${
                      selected === style.value
                        ? "bg-orange-50 border-l-4 border-orange-500"
                        : "hover:bg-gray-50"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{style.emoji}</span>
                    <span className="font-medium text-gray-900">{style.label}</span>
                  </div>
                  {selected === style.value && (
                    <Check className="w-5 h-5 text-orange-500" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

