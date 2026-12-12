"use client";

import React, { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { RACK_ITEMS, formatINR, type ProductItem } from "@/data/catalog";

interface TheRackProps {
  onAddToBag: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    weave: string;
  }) => void;
}

const CATEGORIES = [
  "All pieces",
  "Silk Sarees",
  "Paithani",
  "Bridal Zari",
  "Blouses",
] as const;

export default function TheRack({ onAddToBag }: TheRackProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All pieces");
  const [hoveredItem, setHoveredItem] = useState<ProductItem | null>(
    RACK_ITEMS[0]
  );

  const filtered =
    activeCategory === "All pieces"
      ? RACK_ITEMS
      : RACK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="the-rack" className="py-16 sm:py-24 px-4 sm:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-semibold mb-2">
            — THE COLLECTION
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1210] tracking-tight">
            Curated weaves,{" "}
            <span className="text-[#B45309] italic">on the rail.</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All pieces"
                ? RACK_ITEMS.length
                : RACK_ITEMS.filter((i) => i.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer flex items-center gap-2 border ${
                  active
                    ? "bg-[#6B1218] text-white border-[#6B1218] shadow-md"
                    : "bg-[#FAF8F5] text-[#1A1210] border-[#E5DDD5] hover:border-[#8B1E24]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/20 text-white" : "bg-black/5 text-[#6B5E58]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Clothes Rail */}
        <div className="relative pt-6 pb-8">
          {/* Metallic Rail Rod */}
          <div className="hidden sm:block absolute top-6 left-4 right-4 h-2 rounded-full bg-gradient-to-b from-[#D6D3D1] via-[#F5F5F4] to-[#A8A29E] shadow-sm z-0" />

          <div className="relative z-10 flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar px-4 pt-2 pb-4 justify-start lg:justify-center">
            {filtered.map((item) => {
              const isActive = hoveredItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredItem(item)}
                  onClick={() => setHoveredItem(item)}
                  className={`group shrink-0 w-[165px] sm:w-[185px] flex flex-col items-center cursor-pointer transition-transform duration-300 ${
                    isActive ? "-translate-y-1 scale-[1.03]" : "hover:-translate-y-1"
                  }`}
                >
                  {/* Wooden Hanger SVG */}
                  <svg
                    viewBox="0 0 120 42"
                    className="w-28 h-10 drop-shadow-sm transition-transform duration-300 group-hover:rotate-1"
                    fill="none"
                  >
                    {/* Hook */}
                    <path
                      d="M60 2 C60 0, 68 0, 68 7 C68 12, 60 13, 60 18"
                      stroke="#78716C"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Wooden Shoulder */}
                    <path
                      d="M60 18 L12 36 C8 38, 10 41, 15 41 L105 41 C110 41, 112 38, 108 36 Z"
                      fill="#8B5A2B"
                      stroke="#5C3A1B"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Draped Silk Garment Card */}
                  <div
                    className="relative w-full h-[230px] -mt-1 rounded-b-2xl rounded-t-md shadow-lg overflow-hidden border border-black/10 transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${item.fabricColor} 0%, ${item.fabricColor}dd 65%, ${item.zariColor} 100%)`,
                    }}
                  >
                    {/* Pleat lines for realistic silk drape */}
                    <div
                      className="absolute inset-0 opacity-25 pointer-events-none"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 2px, transparent 2px, transparent 16px, rgba(0,0,0,0.2) 16px, rgba(0,0,0,0.2) 18px)",
                      }}
                    />

                    {/* Zari Gold Border at bottom */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-11 border-t-2 border-[#FDE047]/70 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(90deg, ${item.zariColor}, #D4AF37, ${item.zariColor})`,
                      }}
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/95 font-semibold drop-shadow">
                        Pure Zari
                      </span>
                    </div>

                    {/* Subtle thumbnail preview on hover */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-90 transition-opacity duration-300"
                    />
                  </div>

                  {/* Label */}
                  <div className="mt-3 text-center">
                    <p className="text-xs font-semibold text-[#1A1210] truncate max-w-[165px]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#8B1E24] font-bold">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Hanger Detail Bar */}
        {hoveredItem && (
          <div className="mt-4 max-w-3xl mx-auto rounded-3xl bg-[#FAF7F2] border border-[#EAE2D6] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <img
                src={hoveredItem.image}
                alt={hoveredItem.name}
                className="w-14 h-14 rounded-2xl object-cover object-top border border-[#E5DDD5]"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B1E24] font-semibold">
                  {hoveredItem.category}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1A1210]">
                  {hoveredItem.name}
                </h3>
                <p className="text-xs text-[#6B5E58]">{hoveredItem.weave}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-lg font-bold text-[#1A1210]">
                {formatINR(hoveredItem.price)}
              </span>
              <button
                onClick={() =>
                  onAddToBag({
                    id: hoveredItem.id,
                    name: hoveredItem.name,
                    price: hoveredItem.price,
                    image: hoveredItem.image,
                    weave: hoveredItem.weave,
                  })
                }
                className="rounded-full bg-[#2B0C0E] hover:bg-[#8B1E24] text-white px-5 py-2.5 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
