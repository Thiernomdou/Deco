"use client";

import { motion } from "framer-motion";
import type { RoomType } from "@/types";

interface RoomTypePickerProps {
  selected: RoomType | null;
  onSelect: (roomType: RoomType) => void;
}

const roomTypes: { value: RoomType; label: string; emoji: string }[] = [
  { value: "salon", label: "Salon", emoji: "🛋️" },
  { value: "chambre", label: "Chambre", emoji: "🛏️" },
  { value: "cuisine", label: "Cuisine", emoji: "🍳" },
];

export default function RoomTypePicker({
  selected,
  onSelect,
}: RoomTypePickerProps) {
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-black mb-4">
        Type de pièce
      </h3>
      <div className="grid grid-cols-3 gap-4">
        {roomTypes.map((room) => (
          <motion.button
            key={room.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(room.value)}
            className={`
              p-6 rounded-lg border-2 transition-all
              ${
                selected === room.value
                  ? "border-primary bg-primary/10"
                  : "border-gray-200 hover:border-gray-300"
              }
            `}
          >
            <div className="text-3xl mb-2">{room.emoji}</div>
            <div className="text-sm font-medium text-black">{room.label}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

