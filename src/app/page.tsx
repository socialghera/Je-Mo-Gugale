"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TryTheLook from "@/components/TryTheLook";
import PickASilk from "@/components/PickASilk";
import TheRack from "@/components/TheRack";
import Silk3DShowcase from "@/components/Silk3DShowcase";
import VisitStoreSection from "@/components/VisitStoreSection";
import BagDrawer, { type BagItem } from "@/components/BagDrawer";

export default function HomePage() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const addOneToBag = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    weave: string;
  }) => {
    setBagItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const addManyToBag = (
    items: {
      id: string;
      name: string;
      price: number;
      image: string;
      weave: string;
    }[]
  ) => {
    setBagItems((prev) => {
      const next = [...prev];
      for (const item of items) {
        const idx = next.findIndex((p) => p.id === item.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ ...item, quantity: 1 });
        }
      }
      return next;
    });
    setBagOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalBagCount = bagItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <Navbar
        bagCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenBag={() => setBagOpen(true)}
      />

      <HeroSection />
      <TryTheLook onAddLookToBag={addManyToBag} />
      <PickASilk
        wishlistIds={wishlistIds}
        onToggleWishlist={toggleWishlist}
        onAddToBag={addOneToBag}
      />
      <TheRack onAddToBag={addOneToBag} />
      <Silk3DShowcase />
      <VisitStoreSection />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
      />
    </main>
  );
}
