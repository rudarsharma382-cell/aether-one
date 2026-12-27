"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: "overview", label: "Home", href: "#overview" },
  { id: "teardown", label: "Architecture", href: "#teardown" },
  { id: "orbit", label: "360° Orbit", href: "#orbit" },
  { id: "showcase", label: "Showcase", href: "#showcase" },
  { id: "zoom", label: "Optics", href: "#zoom" },
  { id: "os", label: "OS", href: "#os" },
  { id: "configure", label: "Tech Specs", href: "#configure" },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-5 left-1/2 z-40 flex w-[min(94%,1080px)] -translate-x-1/2 items-center justify-between gap-4">
        {/* Squircle Logo Button (ARC-inspired) */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#overview");
          }}
          aria-label="Aether One Home"
          className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] border border-white/15 bg-[rgba(20,20,22,0.88)] p-1.5 backdrop-blur-[30px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-[1.04] hover:border-white/30"
        >
          <img
            src="/logo-mark.png"
            alt="Aether One"
            className="h-full w-full object-contain"
          />
        </a>

        {/* Apple Studio Dark Frosted Nav Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex h-12 items-center gap-6 rounded-full border border-white/[0.12] bg-[rgba(20,20,22,0.85)] px-6 backdrop-blur-[30px] shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative whitespace-nowrap py-1.5 text-[0.86rem] tracking-[-0.01em] transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-white"
                    : "font-medium text-[#86868b] hover:text-[#f5f5f7]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#0071e3] shadow-[0_0_8px_#0071e3]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Pre-Order Pill CTA */}
        <a
          href="#configure"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#configure");
          }}
          className="hidden md:inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#0071e3] px-6 text-[0.88rem] font-semibold text-white shadow-[0_10px_25px_rgba(0,113,227,0.35)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#0077ed] hover:shadow-[0_12px_30px_rgba(0,113,227,0.5)]"
        >
          Pre-Order
        </a>

        {/* Mobile Burger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`flex md:hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 transition-colors cursor-pointer ${
            mobileOpen
              ? "bg-white text-black"
              : "bg-[#28282a] text-white"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Floating Sheet Menu */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          />
          <div className="fixed top-20 left-1/2 z-40 flex w-[min(90%,360px)] -translate-x-1/2 flex-col gap-2 rounded-[28px] bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:hidden">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-black bg-black/5"
                      : "font-medium text-[#2e2e2e] hover:bg-black/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#configure"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#configure");
              }}
              className="mt-2 rounded-full bg-[#28282a] py-3 text-center text-sm font-semibold text-white"
            >
              Configure Now
            </a>
          </div>
        </>
      )}
    </>
  );
}
