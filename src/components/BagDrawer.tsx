"use client";

import React from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatINR } from "@/data/catalog";

export interface BagItem {
  id: string;
  name: string;
  price: number;
  image: string;
  weave: string;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const whatsappText = encodeURIComponent(
    `Namaskar Je. Mo. Gugale! I would like to enquire/order:\n` +
      items
        .map(
          (i) =>
            `• ${i.name} (${i.quantity}x) — ${formatINR(i.price * i.quantity)}`
        )
        .join("\n") +
      `\nTotal: ${formatINR(subtotal)}`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col justify-between">
        {/* Header */}
        <div className="p-6 border-b border-[#E5DDD5] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8B1E24]" />
            <h3 className="font-serif text-2xl font-semibold text-[#1A1210]">
              Your Silk Bag
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#FAF8F5] flex items-center justify-center cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-serif text-xl text-[#6B5E58] mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-[#8C7E77]">
                Select a look, pick a silk card, or browse the clothes rail to
                add pieces.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#EAE2D6] shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 rounded-xl object-cover object-top shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[#1A1210] truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#6B5E58] truncate">
                    {item.weave}
                  </p>
                  <p className="text-sm font-bold text-[#8B1E24] mt-1">
                    {formatINR(item.price * item.quantity)}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD5] px-2 py-0.5">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-1 hover:text-[#8B1E24] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-1 hover:text-[#8B1E24] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-[#8C7E77] hover:text-[#B91C1C] p-1 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E5DDD5] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B5E58]">Estimated Total</span>
              <span className="text-xl font-bold text-[#1A1210]">
                {formatINR(subtotal)}
              </span>
            </div>

            <a
              href={`https://wa.me/919000000000?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-full bg-[#15803D] hover:bg-[#166534] text-white py-3.5 px-5 text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp (Zero-Fee)
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
