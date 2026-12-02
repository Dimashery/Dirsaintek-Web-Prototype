export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className="grid size-10 place-items-center rounded-xl bg-mint text-xl font-bold text-navy"
      >
        D
      </span>
      <div className="leading-none">
        <p className={`text-xl font-bold ${dark ? "text-white" : "text-navy"}`}>Dirsaintek</p>
        <p className={`mt-1 text-[0.55rem] uppercase tracking-wider ${dark ? "text-white/50" : "text-slate-400"}`}>
          Admin Workspace
        </p>
      </div>
    </div>
  );
}