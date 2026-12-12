"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { LOOKS, formatINR } from "@/data/catalog";

interface TryTheLookProps {
  onAddLookToBag: (
    items: {
      id: string;
      name: string;
      price: number;
      image: string;
      weave: string;
    }[]
  ) => void;
}

export default function TryTheLook({ onAddLookToBag }: TryTheLookProps) {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const activeLook = LOOKS[selectedIndex];
  const totalLookPrice = activeLook.sareePrice + activeLook.blousePrice;

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? LOOKS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === LOOKS.length - 1 ? 0 : prev + 1));
  };

  const handleAddFullLook = () => {
    onAddLookToBag([
      {
        id: `${activeLook.id}-saree`,
        name: activeLook.sareeName,
        price: activeLook.sareePrice,
        image: activeLook.image,
        weave: activeLook.subtitle,
      },
      {
        id: `${activeLook.id}-blouse`,
        name: activeLook.blouseName,
        price: activeLook.blousePrice,
        image: activeLook.image,
        weave: "Custom Tailored Silk Blouse",
      },
    ]);
  };

  return (
    <section id="try-the-look" className="py-16 sm:py-24 px-4 sm:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header with Top-Right Complete-the-Look Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-semibold mb-2">
              — STYLED HEAD TO TOE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1210] tracking-tight">
              Try the <span className="text-[#B45309] italic">Look.</span>
            </h2>
            <p className="text-sm text-[#6B5E58] mt-2">
              Signature drapes, styled head to toe. Tap a look to see the
              pieces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right mr-1">
              <p className="text-[10px] uppercase tracking-wider text-[#6B5E58]">
                Complete the look
              </p>
              <p className="text-sm font-bold text-[#1A1210]">
                {formatINR(totalLookPrice)}
              </p>
            </div>
            <button
              onClick={handleAddFullLook}
              className="rounded-full bg-[#6B1218] hover:bg-[#8B1E24] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors shadow-md cursor-pointer"
            >
              Add full look to bag
              <span className="w-6 h-6 rounded-full bg-white text-[#6B1218] flex items-center justify-center">
                <ShoppingBag className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Borderless Pure-White Studio Models + Right Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex items-end justify-start sm:justify-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar pb-2">
            {LOOKS.map((look, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={look.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative shrink-0 transition-all duration-500 cursor-pointer bg-white focus:outline-none ${
                    isSelected
                      ? "w-[210px] sm:w-[240px] h-[390px] scale-100 opacity-100 z-10"
                      : "w-[155px] sm:w-[175px] h-[330px] opacity-60 hover:opacity-90"
                  }`}
                >
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-contain object-bottom mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Panel: In This Look */}
          <div className="lg:col-span-4 border-l border-[#EFEAE4] pl-0 lg:pl-8 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B5E58] font-semibold">
                In This Look
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-full border border-[#E5DDD5] flex items-center justify-center hover:bg-[#2B0C0E] hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous look"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-medium text-[#6B5E58]">
                  {selectedIndex + 1} of {LOOKS.length}
                </span>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 rounded-full border border-[#E5DDD5] flex items-center justify-center hover:bg-[#2B0C0E] hover:text-white transition-colors cursor-pointer"
                  aria-label="Next look"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1A1210]">
                {activeLook.title}
              </h3>
              <p className="text-xs text-[#6B5E58] mt-1">
                {activeLook.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2.5 border-b border-[#EFEAE4]">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8B1E24]">
                    01 · Saree
                  </p>
                  <p className="text-sm font-medium text-[#1A1210]">
                    {activeLook.sareeName}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1A1210]">
                  {formatINR(activeLook.sareePrice)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2.5 border-b border-[#EFEAE4]">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8B1E24]">
                    02 · Paired Blouse
                  </p>
                  <p className="text-sm font-medium text-[#1A1210]">
                    {activeLook.blouseName}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1A1210]">
                  {formatINR(activeLook.blousePrice)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
