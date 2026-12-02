"use client";

import { useState } from "react";
import { LuEye, LuEyeOff, LuLock } from "react-icons/lu";
import { errorClass, inputClass, labelClass } from "./styles";

export function PasswordField({ error }: { error?: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor="password" className={labelClass}>
        Kata sandi
      </label>
      <div className="relative">
        <LuLock aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          maxLength={128}
          required
          placeholder="Masukkan kata sandi"
          aria-invalid={!!error}
          aria-describedby={error ? "password-error" : undefined}
          className={`${inputClass} pr-12`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          {visible ? <LuEyeOff aria-hidden /> : <LuEye aria-hidden />}
        </button>
      </div>
      {error && (
        <p id="password-error" role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}