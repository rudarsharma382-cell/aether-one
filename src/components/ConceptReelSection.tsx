"use client";

import {
  TiltedGridHero,
  type TiltedGridImage,
} from "@/components/ui/tilted-grid-hero";

const CONCEPT_CROPS: TiltedGridImage[] = [
  {
    src: "/gallery/01-camera-glyph.webp",
    alt: "Aether One rear circular Glyph LED ring and dual 50MP camera optics",
  },
  {
    src: "/gallery/02-front-widgets.webp",
    alt: "Front LTPO OLED display showing monochrome dot-matrix weather and clock widgets",
  },
  {
    src: "/gallery/03-rear-ribbons.webp",
    alt: "Transparent sapphire rear exposing internal conductive ribbon traces and red accent",
  },
  {
    src: "/gallery/04-top-profile.webp",
    alt: "Top titanium perimeter profile with precision speaker vents and camera housing",
  },
  {
    src: "/gallery/05-rear-chassis.webp",
    alt: "Lower milled Grade-5 titanium rear plate with AETHER engraving",
  },
  {
    src: "/gallery/06-bottom-profile.webp",
    alt: "Bottom titanium rail featuring USB-C port, speaker grille, and SIM tray",
  },
  {
    src: "/gallery/07-front-dock.webp",
    alt: "Front display Glyph torch pill control and monochrome icon dock",
  },
  {
    src: "/gallery/08-left-rail.webp",
    alt: "Left titanium rail macro showing machined volume buttons and chamfer",
  },
  {
    src: "/gallery/09-right-rail.webp",
    alt: "Right titanium rail macro showing knurled actuator and power key",
  },
];

export function ConceptReelSection() {
  return (
    <section
      id="blueprint"
      className="relative z-20 w-full border-y border-white/[0.08] bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <TiltedGridHero
          images={CONCEPT_CROPS}
          speed={4.2}
          tileHeight={30}
          aspectRatio={16 / 9}
          gap={7}
          axis={58}
          curve={78}
          fade={14}
          className="h-[540px] w-full rounded-[28px] border border-white/[0.08] bg-[#070709] shadow-[0_30px_60px_rgba(0,0,0,0.65)] sm:h-[600px]"
        >
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center sm:py-14">
            <div className="px-6">
              <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#00e5ff] uppercase drop-shadow-[0_0_10px_rgba(0,229,255,0.35)]">
                INDUSTRIAL DESIGN REEL // CONCEPT DETAILS
              </span>
              <h2 className="arc-gradient-title text-balance text-3xl font-black tracking-[-0.03em] sm:text-5xl">
                Every millimeter,
                <br />
                brought into focus.
              </h2>
            </div>

            <p className="max-w-md text-balance px-6 text-sm leading-relaxed text-[#94a3b8]">
              Cropped directly from the orthographic Aether One hardware sheet
              — from the knurled titanium actuator to the sapphire Glyph ring.
            </p>
          </div>
        </TiltedGridHero>
      </div>
    </section>
  );
}

