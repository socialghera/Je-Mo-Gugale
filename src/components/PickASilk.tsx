"use client";

import React from "react";
import { Heart, Plus } from "lucide-react";
import { SILK_CARDS, formatINR } from "@/data/catalog";

interface PickASilkProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToBag: (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    weave: string;
  }) => void;
}

export default function PickASilk({
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
}: PickASilkProps) {
  return (
    <section
      id="pick-a-silk"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#FAF8F5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-semibold mb-2">
              — INTERACTIVE SILK DECK
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A1210] tracking-tight">
              Pick a <span className="text-[#B45309] italic">Silk</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6B5E58] max-w-xs">
            Tilt a card, inspect the weave, and tap{" "}
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1A1210] text-white text-[11px] font-bold align-middle">
              +
            </span>{" "}
            to drop a saree into your bag.
          </p>
        </div>

        {/* Tilted Cards Deck with 3D Perspective & Transparent-Blended Cutout */}
        <div className="flex gap-5 overflow-x-auto no-scrollbar py-10 px-3">
          {SILK_CARDS.map((card) => {
            const wished = wishlistIds.includes(card.id);
            return (
              <div
                key={card.id}
                style={{
                  backgroundColor: card.bgColor,
                  transformStyle: "preserve-3d",
                }}
                className={`group relative shrink-0 w-[230px] sm:w-[250px] h-[380px] rounded-3xl p-4 text-white shadow-xl transition-all duration-300 ${card.tiltClass} hover:rotate-0 hover:-translate-y-4 hover:scale-[1.04] hover:z-10 flex flex-col justify-between overflow-hidden`}
              >
                {/* Giant Condensed Display Title Behind Model */}
                <div className="relative z-0 pointer-events-none select-none">
                  <h3 className="font-[family-name:var(--font-display)] text-[42px] leading-[0.86] font-bold uppercase tracking-tight text-white/95 drop-shadow-sm">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                  <span className="inline-block mt-1.5 text-[10px] uppercase tracking-[0.18em] text-white/85 font-medium">
                    {card.weave}
                  </span>
                </div>

                {/* White-Background Portrait Blended Cleanly Over Card Color */}
                <div className="absolute inset-x-1 bottom-8 top-14 flex items-end justify-center pointer-events-none z-10">
                  <img
                    src={card.image}
                    alt={`${card.titleLine1} ${card.titleLine2}`}
                    className="h-full w-full object-contain object-bottom mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Bottom Price & Action Bar */}
                <div className="relative z-20 flex items-center justify-between pt-2">
                  <span className="rounded-full bg-black/45 backdrop-blur-md px-3 py-1 text-xs font-bold tracking-wide">
                    {formatINR(card.price)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleWishlist(card.id)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        wished
                          ? "bg-white text-[#E11D48]"
                          : "bg-black/40 text-white hover:bg-black/60"
                      }`}
                      aria-label="Toggle wishlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${wished ? "fill-current" : ""}`}
                      />
                    </button>
                    <button
                      onClick={() =>
                        onAddToBag({
                          id: card.id,
                          name: `${card.titleLine1} ${card.titleLine2}`,
                          price: card.price,
                          image: card.image,
                          weave: card.weave,
                        })
                      }
                      className="w-8 h-8 rounded-full bg-black/75 hover:bg-white hover:text-[#1A1210] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
                      aria-label="Add to bag"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
