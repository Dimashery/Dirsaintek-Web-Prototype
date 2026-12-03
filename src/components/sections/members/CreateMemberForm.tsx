"use client";

import { useState, type FormEvent } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";
import { Field } from "@/components/dashboard/Field";
import { fieldClass, labelClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { memberRoles, memberUnits } from "@/data/members";
import { memberSchema } from "@/lib/validations/member";

type FieldName = "name" | "email" | "unit" | "role";
type Errors = Partial<Record<FieldName, string>>;

const STATUS_OPTIONS = ["Aktif", "Nonaktif"] as const;

export function CreateMemberForm({ onClose }: { onClose: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = memberSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );

    if (!result.success) {
      const flat = result.error.flatten().fieldErrors;
      setErrors({
        name: flat.name?.[0],
        email: flat.email?.[0],
        unit: flat.unit?.[0],
        role: flat.role?.[0],
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    // Simulasi. Nanti diganti Server Action: simpan anggota + kirim email undangan.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);
    setDone(true);
  };

  const describe = (name: FieldName, id: string) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${id}-error` : undefined,
  });

  /* Tampilan sukses */
  if (done) {
    return (
      <div role="status" className="py-6 text-center">
        <Reveal>
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-brand">
            <LuCheck aria-hidden className="size-6" />
          </span>
        </Reveal>
        <SlideText as="p" delay={150} className="mt-4 font-semibold text-navy">
          Anggota berhasil ditambahkan (simulasi)
        </SlideText>
        <Reveal delay={300}>
          <p className="mx-auto mt-1 max-w-xs text-sm text-slate-500">
            Data belum disimpan permanen. Penyimpanan dan pengiriman undangan dibuat di tahap backend.
          </p>
        </Reveal>
        <Reveal delay={400} className="mt-6">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl bg-brand px-8 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Tutup
          </button>
        </Reveal>
      </div>
    );
  }

  /* Form */
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Reveal delay={350}>
        <Field id="mem-name" label="Nama lengkap" error={errors.name}>
          <input
            id="mem-name"
            name="name"
            data-autofocus
            maxLength={60}
            autoComplete="off"
            placeholder="Contoh: Ahmad Fauzi"
            className={`${fieldClass} h-11`}
            {...describe("name", "mem-name")}
          />
        </Field>
      </Reveal>

      <Reveal delay={420}>
        <Field id="mem-email" label="Alamat email" error={errors.email}>
          <input
            id="mem-email"
            name="email"
            type="email"
            inputMode="email"
            maxLength={120}
            autoComplete="off"
            placeholder="nama@dirsaintek.id"
            className={`${fieldClass} h-11`}
            {...describe("email", "mem-email")}
          />
        </Field>
      </Reveal>

      <Reveal delay={490}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="mem-unit" label="Unit kerja" error={errors.unit}>
            <div className="relative">
              <select
                id="mem-unit"
                name="unit"
                defaultValue=""
                className={`${fieldClass} h-11 appearance-none pr-10`}
                {...describe("unit", "mem-unit")}
              >
                <option value="">Pilih unit kerja</option>
                {memberUnits.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <LuChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </Field>

          <Field id="mem-role" label="Peran" error={errors.role}>
            <div className="relative">
              <select
                id="mem-role"
                name="role"
                defaultValue=""
                className={`${fieldClass} h-11 appearance-none pr-10`}
                {...describe("role", "mem-role")}
              >
                <option value="">Pilih peran</option>
                {memberRoles.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <LuChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </Field>
        </div>
      </Reveal>

      <Reveal delay={560}>
        <fieldset>
          <legend className={labelClass}>Status</legend>
          <div className="grid grid-cols-2 gap-2">
            {STATUS_OPTIONS.map((option) => (
              <label key={option} className="cursor-pointer">
                {/* Radio asli disembunyikan, kotak di bawah menjadi tampilannya */}
                <input
                  type="radio"
                  name="status"
                  value={option}
                  defaultChecked={option === "Aktif"}
                  className="peer sr-only"
                />
                <span className="flex h-11 items-center justify-center rounded-xl border border-slate-200 text-sm text-slate-600 transition-colors duration-500 hover:border-slate-300 peer-checked:border-brand peer-checked:bg-brand/10 peer-checked:font-semibold peer-checked:text-brand peer-focus-visible:ring-4 peer-focus-visible:ring-brand/15">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </Reveal>

      <Reveal delay={620}>
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
          Anggota akan menerima email undangan untuk membuat kata sandinya sendiri.
          Admin tidak perlu mengisi atau mengetahui kata sandi.
        </p>
      </Reveal>

      <Reveal delay={680}>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl px-5 text-sm text-slate-600 transition hover:bg-slate-100"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="group relative flex h-11 items-center overflow-hidden rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-transform duration-500 ease-liquid active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-brand-dark transition-transform duration-700 ease-liquid group-hover:scale-[8] motion-reduce:transition-none"
            />
            <span className="relative flex items-center gap-2">
              {submitting ? (
                <>
                  <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Menyimpan...
                </>
              ) : (
                "Simpan anggota"
              )}
            </span>
          </button>
        </div>
      </Reveal>
    </form>
  );
}