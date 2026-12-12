"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw, Sparkles } from "lucide-react";

interface SilkPreset {
  id: string;
  name: string;
  origin: string;
  silkHex: string;
  zariHex: string;
}

const SILK_PRESETS: SilkPreset[] = [
  {
    id: "paithani",
    name: "Royal Cobalt Paithani",
    origin: "Yeola Handloom · Peacock Gold",
    silkHex: "#1E3A8A",
    zariHex: "#F59E0B",
  },
  {
    id: "kanjivaram",
    name: "Bridal Maroon Kanjivaram",
    origin: "Pure Mulberry · Temple Zari",
    silkHex: "#7F1D1D",
    zariHex: "#FACC15",
  },
  {
    id: "emerald",
    name: "Emerald Korvai Silk",
    origin: "Handwoven · Antique Gold",
    silkHex: "#065F46",
    zariHex: "#EAB308",
  },
  {
    id: "banarasi",
    name: "Kesar Gold Banarasi",
    origin: "Katan Silk · Kadwa Brocade",
    silkHex: "#B45309",
    zariHex: "#FEF08A",
  },
];

export default function Silk3DShowcase() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<SilkPreset>(SILK_PRESETS[0]);
  const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const borderMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 4.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Studio Lighting for Silk Sheen
    const ambient = new THREE.AmbientLight(0xfff5e6, 1.1);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff2d6, 2.4);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfbbf24, 1.6);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Sculpted 3D Draped Silk Mesh
    const geometry = new THREE.PlaneGeometry(3.4, 2.5, 64, 48);
    const positionAttr = geometry.attributes.position;
    const basePositions = new Float32Array(positionAttr.array.length);
    basePositions.set(positionAttr.array);

    const silkMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(preset.silkHex),
      roughness: 0.28,
      metalness: 0.18,
      sheen: 1.0,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(preset.zariHex),
      side: THREE.DoubleSide,
    });
    materialRef.current = silkMaterial;

    const silkMesh = new THREE.Mesh(geometry, silkMaterial);
    silkMesh.rotation.x = -0.25;
    scene.add(silkMesh);

    // Woven Gold Zari Border Strip
    const borderGeo = new THREE.PlaneGeometry(3.42, 0.34, 64, 8);
    const borderAttr = borderGeo.attributes.position;
    const borderBase = new Float32Array(borderAttr.array.length);
    borderBase.set(borderAttr.array);

    const borderMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(preset.zariHex),
      roughness: 0.25,
      metalness: 0.82,
      side: THREE.DoubleSide,
    });
    borderMaterialRef.current = borderMat;

    const borderMesh = new THREE.Mesh(borderGeo, borderMat);
    borderMesh.position.y = -1.06;
    borderMesh.position.z = 0.02;
    borderMesh.rotation.x = -0.25;
    scene.add(borderMesh);

    // Drag-to-rotate state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0;
    let targetRotX = -0.25;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.008;
      targetRotX += (e.clientY - prevY) * 0.006;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle silk wave simulation
      for (let i = 0; i < positionAttr.count; i++) {
        const x = basePositions[i * 3];
        const y = basePositions[i * 3 + 1];
        const z =
          Math.sin(x * 2.1 + t * 1.4) * 0.16 +
          Math.cos(y * 1.8 + t * 1.1) * 0.08;
        positionAttr.setZ(i, z);
      }
      positionAttr.needsUpdate = true;
      geometry.computeVertexNormals();

      for (let i = 0; i < borderAttr.count; i++) {
        const x = borderBase[i * 3];
        const y = borderBase[i * 3 + 1] - 1.06;
        const z =
          Math.sin(x * 2.1 + t * 1.4) * 0.16 +
          Math.cos(y * 1.8 + t * 1.1) * 0.08;
        borderAttr.setZ(i, z);
      }
      borderAttr.needsUpdate = true;
      borderGeo.computeVertexNormals();

      if (!isDragging) {
        targetRotY += 0.0025;
      }

      silkMesh.rotation.y += (targetRotY - silkMesh.rotation.y) * 0.08;
      silkMesh.rotation.x += (targetRotX - silkMesh.rotation.x) * 0.08;
      borderMesh.rotation.y = silkMesh.rotation.y;
      borderMesh.rotation.x = silkMesh.rotation.x;

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      borderGeo.dispose();
      silkMaterial.dispose();
      borderMat.dispose();
      renderer.dispose();
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live update Three.js colors when preset changes
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.set(preset.silkHex);
      materialRef.current.sheenColor.set(preset.zariHex);
    }
    if (borderMaterialRef.current) {
      borderMaterialRef.current.color.set(preset.zariHex);
    }
  }, [preset]);

  return (
    <section
      id="weave-3d"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#1E0B0D] text-white"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Story & Swatches */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#F7D794]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Silk Studio
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            Draped in heritage.
            <br />
            <span className="text-[#F7D794] italic">Woven in light.</span>
          </h2>

          <p className="text-sm text-white/75 leading-relaxed">
            Drag the 3D silk drape to inspect how pure mulberry silk and real
            zari threads catch studio light. Switch weaves below to preview
            our signature house dyes.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {SILK_PRESETS.map((item) => {
              const active = preset.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setPreset(item)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-white/15 border-[#F7D794] shadow-lg"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-4 h-4 rounded-full border border-white/40"
                      style={{ backgroundColor: item.silkHex }}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-white/40"
                      style={{ backgroundColor: item.zariHex }}
                    />
                  </div>
                  <p className="text-xs font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-white/60">{item.origin}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Three.js WebGL Canvas */}
        <div className="lg:col-span-7 relative">
          <div
            ref={mountRef}
            className="w-full h-[380px] sm:h-[460px] rounded-3xl bg-gradient-to-br from-[#2B0C0E] via-[#170607] to-[#2B0C0E] border border-white/10 shadow-2xl cursor-grab active:cursor-grabbing overflow-hidden"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="rounded-full bg-black/50 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-white/85 flex items-center gap-1.5 border border-white/10">
              <RotateCw className="w-3.5 h-3.5 text-[#F7D794]" />
              Drag to rotate 3D silk drape
            </span>
            <span className="rounded-full bg-black/50 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-[#F7D794] border border-white/10">
              {preset.name}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
