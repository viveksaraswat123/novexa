export function Footer() {
  return (
    <footer className="bg-[#070f1d] py-[46px] text-[13px] text-[rgba(159,182,214,.7)]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-[18px] px-7">
        <span>© {new Date().getFullYear()} Novexa Global Pvt Ltd · novexa-global.in</span>
        <div className="flex gap-[18px] font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em]">
          <span>IEC REGISTERED</span>
          <span>GST COMPLIANT</span>
          <span>FIEO MEMBER</span>
        </div>
      </div>
    </footer>
  );
}
