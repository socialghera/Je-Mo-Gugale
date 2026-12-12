"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Sparkles } from "lucide-react";
import { LOOKS, formatINR } from "@/data/catalog";

interface TryTheLookProps {
  onAddLookToBag: (items: { id: string; name: string; price: number; image: string; weave: string }[]) => void;
}

export default function TryTheLook({ onAddLookToBag }: TryTheLookProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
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
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-semibold mb-2">
              — STYLED HEAD TO TOE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1210] tracking-tight">
              Try the <span className="text-[#B45309] italic">Look.</span>
            </h2>
            <p className="text-sm text-[#6B5E58] mt-2">
              Signature drapes, styled head to toe. Tap any look to inspect the
              pieces.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#E5DDD5] flex items-center justify-center hover:bg-[#2B0C0E] hover:text-white transition-colors cursor-pointer"
              aria-label="Previous look"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-[#6B5E58] px-2">
              {selectedIndex + 1} of {LOOKS.length} · {activeLook.title}
            </span>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#E5DDD5] flex items-center justify-center hover:bg-[#2B0C0E] hover:text-white transition-colors cursor-pointer"
              aria-label="Next look"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lookbook Grid + Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Models Row */}
          <div className="lg:col-span-8 flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {LOOKS.map((look, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={look.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative shrink-0 w-[210px] sm:w-[230px] h-[360px] rounded-3xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer text-left ${
                    isSelected
                      ? "border-[#8B1E24] ring-2 ring-[#8B1E24]/25 scale-[1.02] shadow-xl"
                      : "border-[#EFEAE4] opacity-75 hover:opacity-100 hover:scale-[1.01]"
                  }`}
                >
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/90 backdrop-blur-md px-3 py-2 border border-black/5">
                    <p className="text-xs font-semibold text-[#1A1210] truncate">
                      {look.title}
                    </p>
                    <p className="text-[11px] text-[#8B1E24] font-medium">
                      {formatINR(look.sareePrice)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: In This Look */}
          <div className="lg:col-span-4 rounded-3xl bg-[#FAF7F2] border border-[#EAE2D6] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B1E24] font-semibold">
                In This Look
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#B45309] font-medium bg-[#FEF3C7] px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" /> Complete Set
              </span>
            </div>

            <h3 className="font-serif text-2xl font-semibold text-[#1A1210]">
              {activeLook.title}
            </h3>
            <p className="text-xs text-[#6B5E58] mb-5">{activeLook.subtitle}</p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#EFEAE4]">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#6B5E58]">
                    01 · Primary Saree
                  </p>
                  <p className="text-sm font-medium text-[#1A1210]">
                    {activeLook.sareeName}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#1A1210]">
                  {formatINR(activeLook.sareePrice)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-white border border-[#EFEAE4]">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#6B5E58]">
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

            <div className="flex items-center justify-between border-t border-[#E5DDD5] pt-4 mb-5">
              <span className="text-xs text-[#6B5E58]">Full Look Total</span>
              <span className="text-xl font-bold text-[#1A1210]">
                {formatINR(totalLookPrice)}
              </span>
            </div>

            <button
              onClick={handleAddFullLook}
              className="w-full rounded-full bg-[#6B1218] hover:bg-[#8B1E24] text-white py-3.5 px-5 text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add full look to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
