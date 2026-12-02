"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { LuCheck, LuChevronDown } from "react-icons/lu";
import { fieldClass, labelClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { submissionCategories } from "@/data/submissions";
import { submissionSchema } from "@/lib/validations/submission";

type FieldName = "title" | "category" | "requester" | "unit" | "description";
type Errors = Partial<Record<FieldName, string>>;

const MAX_DESCRIPTION = 300;

/* Pembungkus kecil: label + isi + pesan error + penghitung karakter */
function Field({
  id,
  label,
  error,
  count,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  count?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {(error || count) && (
        <div className="mt-1.5 flex justify-between gap-3">
          {error ? (
            <p id={`${id}-error`} role="alert" className="text-xs text-red-600">
              {error}
            </p>
          ) : (
            <span />
          )}
          {count && <span className="text-[0.7rem] tabular-nums text-slate-400">{count}</span>}
        </div>
      )}
    </div>
  );
}

export function CreateSubmissionForm({ onClose }: { onClose: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [descriptionLength, setDescriptionLength] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = submissionSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );

    if (!result.success) {
      const flat = result.error.flatten().fieldErrors;
      setErrors({
        title: flat.title?.[0],
        category: flat.category?.[0],
        requester: flat.requester?.[0],
        unit: flat.unit?.[0],
        description: flat.description?.[0],
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    // Simulasi. Nanti diganti Server Action yang menyimpan ke database.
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
          Pengajuan berhasil dibuat (simulasi)
        </SlideText>
        <Reveal delay={300}>
          <p className="mx-auto mt-1 max-w-xs text-sm text-slate-500">
            Data belum disimpan permanen. Penyimpanan ke database dibuat di tahap backend.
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
        <Field id="sub-title" label="Judul pengajuan" error={errors.title}>
          <input
            id="sub-title"
            name="title"
            data-autofocus
            maxLength={100}
            placeholder="Contoh: Sistem Monitoring Kualitas Air"
            className={`${fieldClass} h-11`}
            {...describe("title", "sub-title")}
          />
        </Field>
      </Reveal>

      <Reveal delay={420}>
        <Field id="sub-category" label="Kategori" error={errors.category}>
          <div className="relative">
            <select
              id="sub-category"
              name="category"
              defaultValue=""
              className={`${fieldClass} h-11 appearance-none pr-10`}
              {...describe("category", "sub-category")}
            >
              <option value="">Pilih kategori</option>
              {submissionCategories.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <LuChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            />
          </div>
        </Field>
      </Reveal>

      <Reveal delay={490}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="sub-requester" label="Nama pengusul" error={errors.requester}>
            <input
              id="sub-requester"
              name="requester"
              maxLength={60}
              placeholder="Nama lengkap"
              className={`${fieldClass} h-11`}
              {...describe("requester", "sub-requester")}
            />
          </Field>
          <Field id="sub-unit" label="Unit kerja" error={errors.unit}>
            <input
              id="sub-unit"
              name="unit"
              maxLength={60}
              placeholder="Contoh: Teknologi Pertanian"
              className={`${fieldClass} h-11`}
              {...describe("unit", "sub-unit")}
            />
          </Field>
        </div>
      </Reveal>

      <Reveal delay={560}>
        <Field
          id="sub-description"
          label="Deskripsi singkat"
          error={errors.description}
          count={`${descriptionLength}/${MAX_DESCRIPTION}`}
        >
          <textarea
            id="sub-description"
            name="description"
            rows={4}
            maxLength={MAX_DESCRIPTION}
            onChange={(event) => setDescriptionLength(event.target.value.length)}
            placeholder="Jelaskan tujuan dan manfaat inovasi yang diajukan."
            className={`${fieldClass} resize-none py-3`}
            {...describe("description", "sub-description")}
          />
        </Field>
      </Reveal>

      <Reveal delay={630}>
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
                "Kirim pengajuan"
              )}
            </span>
          </button>
        </div>
      </Reveal>
    </form>
  );
}