import { LuShieldCheck } from "react-icons/lu";
import { BrandLogo } from "@/components/auth/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";

export function LoginBrandPanel() {
  return (
    <aside className="relative hidden w-[42%] shrink-0 flex-col justify-between overflow-hidden bg-navy p-10 text-white lg:flex">
      {/* Blob cair di latar belakang */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-1/4 size-80 animate-blob bg-mint/20 blur-3xl motion-reduce:animate-none" />
        <div
          className="absolute -right-24 bottom-1/4 size-72 animate-blob bg-brand/40 blur-3xl motion-reduce:animate-none"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      <div className="relative">
        <Reveal>
          <BrandLogo dark />
        </Reveal>
      </div>

      <div className="relative">
        <Reveal delay={150}>
          <span className="inline-block rounded-full bg-white/10 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-wider text-mint">
            Ruang kolaborasi inovasi
          </span>
        </Reveal>

        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight">
          <SlideText delay={300}>Satu ruang untuk</SlideText>
          <SlideText delay={420}>inovasi berdampak.</SlideText>
        </h1>

        <Reveal delay={650} className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
          <p>Kelola pengajuan, keuangan, dan karya inovasi dalam satu ekosistem yang terhubung.</p>
        </Reveal>
      </div>

      <div className="relative space-y-6">
        <Reveal delay={800}>
          <p className="flex items-center gap-2.5 text-xs text-white/80">
            <LuShieldCheck aria-hidden className="size-4 text-mint" />
            Terpusat. Terstruktur. Terlindungi.
          </p>
        </Reveal>
        <p className="text-[0.65rem] text-white/40">
          © {new Date().getFullYear()} Dirsaintek. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </aside>
  );
}