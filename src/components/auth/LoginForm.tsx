"use client";

import { useActionState } from "react";
import { LuArrowRight, LuMail, LuShieldCheck } from "react-icons/lu";
import { loginAction, type LoginState } from "@/actions/auth";
import { PasswordField } from "./PasswordField";
import { errorClass, inputClass, labelClass } from "./styles";

const initialState: LoginState = { status: "idle" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  const emailError = state.status === "error" ? state.fieldErrors?.email : undefined;
  const passwordError = state.status === "error" ? state.fieldErrors?.password : undefined;
  const formMessage = state.status === "error" ? state.message : undefined;
  const savedEmail = state.status === "error" ? state.email : undefined;

  return (
    <form action={formAction} noValidate className="space-y-5">
      {/* Honeypot: disembunyikan dari manusia, bot akan mengisinya */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] size-0 opacity-0"
      />

      <div>
        <label htmlFor="email" className={labelClass}>
          Alamat email
        </label>
        <div className="relative">
          <LuMail aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={120}
            required
            defaultValue={savedEmail}
            placeholder="nama@dirsaintek.id"
            aria-invalid={!!emailError}
            aria-describedby={emailError ? "email-error" : undefined}
            className={inputClass}
          />
        </div>
        {emailError && (
          <p id="email-error" role="alert" className={errorClass}>
            {emailError}
          </p>
        )}
      </div>

      <PasswordField error={passwordError} />

      <div className="flex items-center justify-between text-xs">
        <label className="flex cursor-pointer items-center gap-2 text-slate-500">
          <input type="checkbox" name="remember" className="size-4 rounded border-slate-300 accent-brand" />
          Ingat saya
        </label>
        <a href="#" className="font-semibold text-brand transition hover:text-brand-dark">
          Lupa kata sandi?
        </a>
      </div>

      {formMessage && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">
          {formMessage}
        </p>
      )}
      {state.status === "success" && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
          Login berhasil (simulasi). Dashboard dibuat di tahap berikutnya.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand text-sm font-semibold text-white transition-transform duration-500 ease-liquid active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {/* Lingkaran yang membesar saat hover = efek cairan */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-brand-dark transition-transform duration-700 ease-liquid motion-reduce:transition-none group-hover:scale-[14]"
        />
        <span className="relative flex items-center gap-2">
          {pending ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Memproses...
            </>
          ) : (
            <>
              Masuk
              <LuArrowRight aria-hidden className="transition-transform duration-500 ease-liquid group-hover:translate-x-1" />
            </>
          )}
        </span>
      </button>

      <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <LuShieldCheck aria-hidden className="mt-0.5 shrink-0 text-brand" />
        <p>Akses terbatas untuk administrator dan anggota Dirsaintek yang terdaftar.</p>
      </div>
    </form>
  );
}