import { LuArrowUpRight, LuCircleHelp } from "react-icons/lu";
import { BrandLogo } from "@/components/auth/BrandLogo";
import { LoginForm } from "@/components/auth/LoginForm";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";

export function LoginFormPanel() {
  return (
    <section className="flex min-h-dvh flex-1 flex-col px-6 py-8 sm:px-10">
      <header className="flex items-center justify-between">
        {/* Logo hanya tampil di layar kecil karena panel kiri disembunyikan */}
        <div className="lg:invisible">
          <BrandLogo />
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <LuCircleHelp aria-hidden className="size-4" />
          <span className="hidden sm:inline">Butuh bantuan?</span>
          <a href="#" className="flex items-center gap-0.5 font-semibold text-brand transition hover:text-brand-dark">
            Hubungi admin <LuArrowUpRight aria-hidden />
          </a>
        </p>
      </header>

      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
        <Reveal delay={100}>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-brand">Selamat datang</p>
        </Reveal>

        <SlideText as="h2" delay={200} className="mt-2 text-3xl font-bold tracking-tight text-navy">
          Masuk ke Dirsaintek
        </SlideText>

        <Reveal delay={350} className="mb-8 mt-3">
          <p className="max-w-xs text-sm leading-relaxed text-slate-500">
            Silakan masuk menggunakan akun terdaftar untuk mengakses ruang kerja Anda.
          </p>
        </Reveal>

        <Reveal delay={500}>
          <LoginForm />
        </Reveal>

        <Reveal delay={650} className="mt-6 text-center text-xs text-slate-500">
          <p>
            Belum memiliki akses?{" "}
            <a href="#" className="font-semibold text-brand transition hover:text-brand-dark">
              Hubungi administrator
            </a>
          </p>
        </Reveal>
      </div>

      <footer className="flex items-center justify-between text-[0.65rem] text-slate-400">
        <span>Portal Admin Dirsaintek</span>
        <a href="#" className="transition hover:text-slate-700">
          Kebijakan Privasi
        </a>
      </footer>
    </section>
  );
}