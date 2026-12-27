interface TransitionDividerProps {
  tag: string;
  headline: string;
  description: string;
}

export function TransitionDivider({
  tag,
  headline,
  description,
}: TransitionDividerProps) {
  return (
    <section className="relative z-20 flex min-h-[50vh] w-full items-center justify-center bg-[#070709] px-6 py-28 text-center shadow-[0_-20px_40px_rgba(0,0,0,0.4),0_20px_40px_rgba(0,0,0,0.4)] sm:py-36">
      <div className="mx-auto flex max-w-[780px] flex-col items-center">
        <span className="mb-5 text-xs font-bold tracking-[0.16em] text-[#00e5ff] uppercase">
          {tag}
        </span>
        <h2 className="mb-5 text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.08] font-bold tracking-[-0.035em] text-[#f5f5f7]">
          {headline}
        </h2>
        <p className="max-w-[580px] text-[clamp(0.95rem,1.4vw,1.15rem)] leading-[1.6] font-normal text-[#86868b]">
          {description}
        </p>
      </div>
    </section>
  );
}
