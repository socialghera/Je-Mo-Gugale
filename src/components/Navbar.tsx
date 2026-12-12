"use client";

import React, { useState } from "react";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  bagCount: number;
  wishlistCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Try the Look", href: "#try-the-look" },
  { label: "Pick a Silk", href: "#pick-a-silk" },
  { label: "The Rack", href: "#the-rack" },
  { label: "3D Weave", href: "#weave-3d" },
  { label: "Heritage", href: "#heritage" },
];

export default function Navbar({
  bagCount,
  wishlistCount,
  onOpenBag,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 flex justify-center pointer-events-none">
      <div className="pointer-events-auto w-full max-w-5xl rounded-full bg-[#2B0C0E]/92 backdrop-blur-md text-white shadow-[0_14px_40px_rgba(26,18,16,0.28)] border border-white/15 px-3 py-2 flex items-center justify-between gap-3">
        {/* Brand Logo Badge */}
        <a
          href="#home"
          className="flex items-center gap-2.5 bg-white rounded-full px-3 py-1 shrink-0 shadow-sm hover:scale-[1.02] transition-transform"
        >
          <img
            src="./images/logo.png"
            alt="Je. Mo. Gugale Since 1899"
            className="h-7 w-auto object-contain"
          />
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:flex items-center justify-center relative w-9 h-9 rounded-full bg-white/10 text-white/90"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D99B16] text-[#1A1210] text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>

          <button
            onClick={onOpenBag}
            className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E11D48] text-white text-[10px] font-bold flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </button>

          <a
            href="#visit-store"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white text-[#2B0C0E] px-4 py-1.5 text-xs font-semibold hover:bg-[#F7E8D0] transition-colors"
          >
            Visit Store
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-white cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden absolute top-16 left-4 right-4 rounded-3xl bg-[#2B0C0E]/95 backdrop-blur-lg text-white p-5 border border-white/15 shadow-2xl">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-white/90 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#visit-store"
              onClick={() => setMobileOpen(false)}
              className="mt-2 text-center rounded-full bg-white text-[#2B0C0E] px-4 py-2.5 text-sm font-semibold"
            >
              Visit Store · Since 1899
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
