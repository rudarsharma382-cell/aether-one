const MATRIX_METRICS = [
  {
    value: "2,600 Nits",
    label: "Peak LTPO OLED brightness calibrated for crisp outdoor contrast",
    accent: true,
  },
  {
    value: "120Hz LTPO",
    label: "Adaptive refresh rate scaling seamlessly down to 1 Hz standby",
    accent: false,
  },
  {
    value: "0.001mm",
    label: "CNC machining tolerance across the Grade-5 titanium perimeter",
    accent: false,
  },
  {
    value: "5,200 mAh",
    label: "Stacked silicon-carbon cell paired with 65W wired fast delivery",
    accent: true,
  },
];

export function TechMatrixDivider() {
  return (
    <section className="relative z-20 w-full border-y hairline-border bg-gradient-to-b from-[#050507] via-[#080a0f] to-[#050507] px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-12">
          <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#00e5ff] uppercase drop-shadow-[0_0_10px_rgba(0,229,255,0.4)]">
            HARDWARE MATRIX // OPTICS & THERMAL FLOW
          </span>
          <h2 className="arc-gradient-title text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.05] font-black tracking-[-0.04em]">
            Uncompromising Optics & Thermal Flow.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MATRIX_METRICS.map((item) => (
            <div
              key={item.value}
              className="rounded-[22px] border border-white/[0.08] bg-[rgba(20,22,29,0.5)] px-6 py-7 text-center backdrop-blur-[20px] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(0,229,255,0.35)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.5),0_0_20px_rgba(0,229,255,0.15)]"
            >
              <div
                className={`mb-2 text-[1.8rem] font-black tracking-[-0.02em] ${
                  item.accent ? "text-[#00e5ff]" : "text-white"
                }`}
              >
                {item.value}
              </div>
              <p className="text-[0.85rem] leading-[1.4] font-medium text-[#94a3b8]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
