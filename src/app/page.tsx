"use client";

import { useEffect, useState } from "react";
import { BootCurtain } from "@/components/BootCurtain";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TransitionDivider } from "@/components/TransitionDivider";
import { ScrollSequenceSection } from "@/components/ScrollSequenceSection";
import { TechMatrixDivider } from "@/components/TechMatrixDivider";
import { AetherOSStage } from "@/components/os/AetherOSStage";
import { ConceptReelSection } from "@/components/ConceptReelSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { ConfigureSection } from "@/components/ConfigureSection";
import { AetherOSProvider } from "@/store/aetherOSStore";

const SECTION_IDS = [
  "overview",
  "teardown",
  "orbit",
  "showcase",
  "zoom",
  "os",
  "configure",
] as const;

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<string>("overview");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  return (
    <AetherOSProvider>
      <div className="min-h-screen bg-[#0A0A0C] text-[#C8CCD0]">
        <BootCurtain />
        <Navbar activeSection={activeSection} />

        <main>
          {/* 00 // Hero Landing */}
          <HeroSection />

          {/* Space 01 */}
          <TransitionDivider
            tag="01 // INTERNAL ARCHITECTURE"
            headline="Engineered from the Inside Out."
            description="Scroll through the full layered teardown to inspect the vapor chamber, logic core, and modular titanium frame."
          />

          {/* 3D View 01 — Exploded Teardown */}
          <ScrollSequenceSection
            id="teardown"
            shot="exploded"
            studioTone="dark"
            heightClass="h-[320vh]"
          />

          {/* Space 02 */}
          <TransitionDivider
            tag="02 // 360° STRUCTURAL ORBIT"
            headline="Precision Crafted from Every Angle."
            description="Continue scrolling for a full orbital inspection of the CNC titanium perimeter and transparent sapphire rear."
          />

          {/* 3D View 02 — 360° Orbital Inspection */}
          <ScrollSequenceSection
            id="orbit"
            shot="orbit"
            studioTone="dark"
            heightClass="h-[320vh]"
            watermarkText="AETHER ONE"
          />

          {/* Space 03 — Hardware Matrix */}
          <TechMatrixDivider />

          {/* 3D View 03 — Multi-Angle Studio Showcase */}
          <ScrollSequenceSection
            id="showcase"
            shot="showcase"
            studioTone="light"
            heightClass="h-[300vh]"
          />

          {/* Space 04 */}
          <TransitionDivider
            tag="04 // OPTICAL ZOOM & DISPLAY"
            headline="Sub-Pixel Clarity. Zero Compromise."
            description="Pull back from macro display calibration to the complete Grade-5 titanium chassis in studio space."
          />

          {/* 3D View 04 — Pure Standalone Optical Zoom */}
          <ScrollSequenceSection
            id="zoom"
            shot="lock-handoff"
            studioTone="light"
            heightClass="h-[280vh]"
          />

          {/* Standalone Interactive OS Showcase (Unconnected to 3D Video) */}
          <AetherOSStage />

          {/* Concept Sheet Curved 3D Gallery Reel */}
          <ConceptReelSection />

          {/* Space 05 — Comparison Matrix */}
          <ComparisonSection />

          {/* 06 — Configurator (Synced with Aether OS Finish & Glyph) */}
          <ConfigureSection />
        </main>
      </div>
    </AetherOSProvider>
  );
}
