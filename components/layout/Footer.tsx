export function Footer() {
  return (
    <footer className="bg-[#060c18] py-[46px] text-[13px] text-[#8a9ab5]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-[18px] px-7">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">EXECUTING IDEAS | EXPANDING BRANDS</div>
          <div className="mt-2">© {new Date().getFullYear()} Novexa Global Pvt Ltd</div>
        </div>
        <div className="flex gap-[18px] font-[family-name:var(--font-mono)] text-[11px] tracking-[0.08em] text-[#4a7fa5]">
          <span>branding</span>
          <span>printing</span>
          <span>posm</span>
          <span>events</span>
        </div>
      </div>
    </footer>
  );
}
