"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const MARQUEE_ITEMS = [
  "TRY THE LOOK — Styled Paithani & Kanjivaram",
  "PURE ZARI — Handwoven Silver-Core Gold Borders",
  "THE RACK — Browse the Full Rail of Silks",
  "BRIDAL HEIRLOOM — Crafted for Generations",
  "JE. MO. GUGALE — Heritage Clothiers Since 1899",
];

export default function HeroSection() {
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroImgRef.current) {
        // Continuous slow cinematic zoom/pan loop like a live showroom video
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.0, xPercent: -1 },
          {
            scale: 1.09,
            xPercent: 1,
            duration: 9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      }
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.2,
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="relative pt-20 px-3 sm:px-6 pb-4">
      <div className="relative mx-auto max-w-7xl h-[78vh] min-h-[520px] max-h-[760px] rounded-3xl overflow-hidden shadow-2xl bg-[#1A1210]">
        {/* Hero Background Image with continuous cinematic motion */}
        <img
          ref={heroImgRef}
          src="./images/hero-showroom.jpg"
          alt="Je. Mo. Gugale Heritage Silk Showroom"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />

        {/* Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0809]/90 via-[#1A0809]/25 to-black/25" />

        {/* Top Heritage Tag */}
        <div className="absolute top-6 left-6 sm:left-10 flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-white text-[11px] tracking-[0.2em] uppercase">
          <span className="w-2 h-2 rounded-full bg-[#D99B16] animate-pulse" />
          Heritage Clothiers · Est. 1899
        </div>

        {/* Bottom Editorial Headline */}
        <div
          ref={textRef}
          className="absolute bottom-16 left-6 right-6 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-white"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#F7D794] mb-2">
              01 · The Drape
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
              Made to move
              <br />
              with you.
            </h1>
          </div>

          <div className="max-w-sm">
            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-4">
              Heavy enough to fall true, soft enough to live in. Handpicked
              Kanjivaram, Paithani, and Banarasi weaves from{" "}
              <span className="font-semibold text-white">Je. Mo. Gugale</span>.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="#try-the-look"
                className="rounded-full bg-white text-[#2B0C0E] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#F7E8D0] transition-colors"
              >
                Explore Looks
              </a>
              <a
                href="#weave-3d"
                className="rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-white/25 transition-colors"
              >
                3D Silk Studio
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Marquee Ticker */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#2B0C0E]/95 border-t border-white/10 py-2.5 overflow-hidden">
          <div className="animate-marquee text-[11px] uppercase tracking-[0.18em] text-[#F7E8D0]/90 font-medium">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="mx-6 whitespace-nowrap">
                ✦ {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
