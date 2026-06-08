export function PageHero({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-[var(--color-navy)] pb-[clamp(56px,8vw,96px)] pt-[150px] text-white">
      <div
        className="pointer-events-none absolute left-1/2 top-[-40%] h-[640px] w-[640px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(35,75,133,.40), transparent 62%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(159,182,214,.16) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000, transparent 75%)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-7">
        <span className="kicker">{kicker}</span>
        <h1 className="heading mt-4 max-w-[820px] text-[clamp(30px,4.4vw,52px)] text-white">{title}</h1>
        {subtitle && (
          <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-[rgba(233,238,247,.72)]">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}
