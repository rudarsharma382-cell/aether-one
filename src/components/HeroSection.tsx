"use client";

import AsteroidBeltPlanet from "@/components/ui/asteroid-belt-planet";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="overview" className="relative w-full bg-black">
      <AsteroidBeltPlanet
        height="max(100svh, 760px)"
        interactive
        shatter
        reform={9000}
        params={{
          center: [0.56, 0.48],
          size: 0.94,
          ink: "#f2f0ea",
          background: "#000000",
          stipple: "dither",
          levels: 4,
          tilt: 22,
          roll: 28,
          beltShadow: 0.85,
        }}
        aria-label="Aether One flagship phone imposed over an interactive 3D cratered planet and asteroid belt"
      >
        <div className="pointer-events-none mx-auto grid h-full max-w-[1360px] grid-cols-1 items-center gap-6 px-6 pt-24 pb-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:pt-20">
          {/* Left Column: Shatterable Typography & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <p
              data-shatter
              className="w-fit font-mono-tabular text-[11px] tracking-[0.26em] text-[#f2f0ea]/65 uppercase"
            >
              AETHER HARDWARE LABS // BATCH 01
            </p>

            <h1
              data-shatter
              className="font-display-dot mt-4 w-fit text-[clamp(2.4rem,5.2vw,4.9rem)] leading-[1.04] tracking-[-0.04em] text-[#f2f0ea] uppercase"
            >
              AETHER ONE
              <span className="block">BUILT TO BE SEEN</span>
            </h1>

            <p
              data-shatter
              className="mt-5 w-fit max-w-[44ch] text-sm leading-relaxed text-[#f2f0ea]/75 sm:text-base"
            >
              Grade-5 titanium unibody, transparent sapphire optics, and
              modular stacked silicon — engineered with its own gravity.
            </p>

            <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("teardown")}
                className="rounded-full bg-[#f2f0ea] px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_0_24px_rgba(242,240,234,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white cursor-pointer"
              >
                Explore Hardware
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("configure")}
                className="rounded-full border border-white/20 bg-black/55 px-6 py-3.5 text-sm font-medium text-[#f2f0ea] backdrop-blur-md transition-colors duration-200 hover:border-white/45 hover:bg-black/75 cursor-pointer"
              >
                Pre-Order
              </button>
            </div>

            <p className="mt-6 font-mono-tabular text-[10px] tracking-[0.18em] text-[#f2f0ea]/40 uppercase">
              Drag space to tilt belt · Grab &amp; throw a rock at headline
            </p>
          </div>

          {/* Right Column: Side-by-Side Aether One Phone Imposed on Scene */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
            <img
              src="/hero-phone.png"
              alt="Aether One front display and transparent rear hardware side by side"
              draggable={false}
              className="pointer-events-none max-h-[36vh] w-auto select-none object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.95)] sm:max-h-[44vh] lg:max-h-[74vh]"
            />
          </div>
        </div>
      </AsteroidBeltPlanet>
    </section>
  );
}
