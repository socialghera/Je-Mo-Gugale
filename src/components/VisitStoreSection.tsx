"use client";

import React from "react";
import { Award, Clock, MapPin, Phone } from "lucide-react";

export default function VisitStoreSection() {
  return (
    <footer
      id="heritage"
      className="bg-[#FAF8F5] border-t border-[#EAE2D6] pt-16 pb-10 px-4 sm:px-8"
    >
      <div
        id="visit-store"
        className="max-w-7xl mx-auto rounded-3xl bg-white border border-[#EAE2D6] p-8 sm:p-12 shadow-sm mb-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-block rounded-2xl bg-[#FAF8F5] border border-[#EAE2D6] px-4 py-2">
              <img
                src="./images/logo.png"
                alt="Je. Mo. Gugale Since 1899"
                className="h-12 w-auto object-contain"
              />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1210]">
              Over a Century of{" "}
              <span className="text-[#8B1E24] italic">Pure Weaves.</span>
            </h2>
            <p className="text-sm text-[#6B5E58] max-w-xl leading-relaxed">
              Since 1899, Je. Mo. Gugale (जे. मो. गुगळे) has been a trusted
              house for bridal Paithani, handwoven Kanjivaram, and festive
              ceremonial silks. Visit our flagship showroom for private bridal
              styling.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 text-sm">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F5]">
              <MapPin className="w-4 h-4 text-[#8B1E24] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1A1210]">Flagship Showroom</p>
                <p className="text-xs text-[#6B5E58]">
                  Main Market Road, Heritage Cloth Market (Replace with client
                  address)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F5]">
              <Clock className="w-4 h-4 text-[#8B1E24] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1A1210]">Showroom Hours</p>
                <p className="text-xs text-[#6B5E58]">
                  Mon – Sun · 10:00 AM to 8:30 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF8F5]">
              <Phone className="w-4 h-4 text-[#8B1E24] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1A1210]">
                  Bridal Appointments
                </p>
                <p className="text-xs text-[#6B5E58]">
                  +91 90000 00000 · WhatsApp Concierge
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5E58]">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[#B45309]" />
          <span>© 2026 Je. Mo. Gugale (जे. मो. गुगळे) · Since 1899</span>
        </div>
        <span>Interactive Demo Build · Next.js + GSAP + Lenis + Three.js</span>
      </div>
    </footer>
  );
}
