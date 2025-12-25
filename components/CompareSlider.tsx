"use client";

import { CompareSlider as ReactCompareSlider } from "react-compare-slider";

interface CompareSliderProps {
  beforeImage: string;
  afterImage: string;
  demo?: boolean;
  locked?: boolean;
}

export default function CompareSlider({
  beforeImage,
  afterImage,
  demo = false,
  locked = false,
}: CompareSliderProps) {
  return (
    <div className="relative w-full rounded-lg overflow-hidden border-2 border-gray-200">
      <ReactCompareSlider
        itemOne={
          <div className="w-full h-full">
            <img
              src={beforeImage}
              alt="Avant"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-medium">
              Avant
            </div>
          </div>
        }
        itemTwo={
          <div className="w-full h-full relative">
            <img
              src={afterImage}
              alt="Après"
              className={`w-full h-full object-cover ${
                locked ? "blur-[15px]" : ""
              }`}
            />
            <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded text-sm font-medium">
              Après
            </div>
            {locked && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="bg-white/90 px-6 py-3 rounded-lg text-center">
                  <p className="text-sm font-semibold text-black mb-1">
                    Image verrouillée
                  </p>
                  <p className="text-xs text-gray-600">
                    Débloquez pour voir en HD
                  </p>
                </div>
              </div>
            )}
          </div>
        }
        className="w-full"
        style={{ height: "500px" }}
      />
    </div>
  );
}

