"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { LuCheck, LuChevronDown, LuImagePlus } from "react-icons/lu";
import { Field } from "@/components/dashboard/Field";
import { fieldClass, labelClass } from "@/components/dashboard/styles";
import { Reveal } from "@/components/motion/Reveal";
import { SlideText } from "@/components/motion/SlideText";
import { productCategories } from "@/data/products";
import {
  IMAGE_TYPES,
  MAX_IMAGE_MB,
  productSchema,
} from "@/lib/validations/product";

type FieldName = "name" | "category" | "tkt" | "inventor" | "team" | "description";
type Errors = Partial<Record<FieldName, string>>;

const MAX_DESCRIPTION = 300;
const TKT_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function CreateProductForm({ onClose }: { onClose: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [descriptionLength, setDescriptionLength] = useState(0);
  const [preview, setPreview] = useState<string>();
  const [imageError, setImageError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // Alamat sementara untuk pratinjau foto harus dibebaskan, kalau tidak memori terbuang.
  // Cleanup ini jalan saat foto diganti dan saat modal ditutup.
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];

    setImageError(undefined);
    setPreview(undefined);
    if (!file) return;

    if (!IMAGE_TYPES.includes(file.type)) {
      setImageError("Format harus JPG, PNG, atau WebP.");
      input.value = ""; // kosongkan pilihan yang tidak valid
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setImageError(`Ukuran foto maksimal ${MAX_IMAGE_MB} MB.`);
      input.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = productSchema.safeParse(
      Object.fromEntries(new FormData(event.currentTarget)),
    );

    if (!result.success) {
      const flat = result.error.flatten().fieldErrors;
      setErrors({
        name: flat.name?.[0],
        category: flat.category?.[0],
        tkt: flat.tkt?.[0],
        inventor: flat.inventor?.[0],
        team: flat.team?.[0],
        description: flat.description?.[0],
      });
      return;
    }

    setErrors({});
    setSubmitting(true);
    // Simulasi. Nanti diganti Server Action: simpan data + unggah foto ke penyimpanan.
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
          Produk berhasil ditambahkan (simulasi)
        </SlideText>
        <Reveal delay={300}>
          <p className="mx-auto mt-1 max-w-xs text-sm text-slate-500">
            Data dan foto belum disimpan permanen. Penyimpanan dibuat di tahap backend.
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
        <Field id="prod-name" label="Nama produk" error={errors.name}>
          <input
            id="prod-name"
            name="name"
            data-autofocus
            maxLength={80}
            placeholder="Contoh: AquaSense — Monitor Kualitas Air"
            className={`${fieldClass} h-11`}
            {...describe("name", "prod-name")}
          />
        </Field>
      </Reveal>

      <Reveal delay={420}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="prod-category" label="Kategori" error={errors.category}>
            <div className="relative">
              <select
                id="prod-category"
                name="category"
                defaultValue=""
                className={`${fieldClass} h-11 appearance-none pr-10`}
                {...describe("category", "prod-category")}
              >
                <option value="">Pilih kategori</option>
                {productCategories.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              <LuChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </Field>

          <Field id="prod-tkt" label="Kesiapan teknologi (TKT)" error={errors.tkt}>
            <div className="relative">
              <select
                id="prod-tkt"
                name="tkt"
                defaultValue=""
                className={`${fieldClass} h-11 appearance-none pr-10`}
                {...describe("tkt", "prod-tkt")}
              >
                <option value="">Pilih TKT</option>
                {TKT_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    TKT {level}
                  </option>
                ))}
              </select>
              <LuChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            </div>
          </Field>
        </div>
      </Reveal>

      <Reveal delay={490}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="prod-inventor" label="Nama inventor" error={errors.inventor}>
            <input
              id="prod-inventor"
              name="inventor"
              maxLength={60}
              placeholder="Nama lengkap"
              className={`${fieldClass} h-11`}
              {...describe("inventor", "prod-inventor")}
            />
          </Field>
          <Field id="prod-team" label="Tim" error={errors.team}>
            <input
              id="prod-team"
              name="team"
              maxLength={60}
              placeholder="Contoh: Tim AquaSense"
              className={`${fieldClass} h-11`}
              {...describe("team", "prod-team")}
            />
          </Field>
        </div>
      </Reveal>

      <Reveal delay={560}>
        <Field
          id="prod-description"
          label="Deskripsi singkat"
          error={errors.description}
          count={`${descriptionLength}/${MAX_DESCRIPTION}`}
        >
          <textarea
            id="prod-description"
            name="description"
            rows={3}
            maxLength={MAX_DESCRIPTION}
            onChange={(event) => setDescriptionLength(event.target.value.length)}
            placeholder="Jelaskan fungsi dan manfaat produk."
            className={`${fieldClass} resize-none py-3`}
            {...describe("description", "prod-description")}
          />
        </Field>
      </Reveal>

      <Reveal delay={630}>
        <div>
          <span className={labelClass}>Foto produk (opsional)</span>
          {/* Input asli disembunyikan, label di bawah menjadi tampilannya */}
          <input
            id="prod-image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            className="peer sr-only"
          />
          <label
            htmlFor="prod-image"
            className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 transition hover:border-brand hover:bg-brand/5 peer-focus-visible:ring-4 peer-focus-visible:ring-brand/15"
          >
            <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-white text-slate-400 ring-1 ring-slate-200">
              {preview ? (
                // <img> biasa, karena alamat sementara (blob) tidak cocok untuk next/image
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Pratinjau foto produk" className="size-full object-cover" />
              ) : (
                <LuImagePlus aria-hidden className="size-6" />
              )}
            </span>
            <span className="text-xs text-slate-500">
              <span className="block font-medium text-slate-700">
                {preview ? "Ganti foto" : "Pilih foto"}
              </span>
              JPG, PNG, atau WebP. Maksimal {MAX_IMAGE_MB} MB.
            </span>
          </label>
          {imageError && (
            <p role="alert" className="mt-1.5 text-xs text-red-600">
              {imageError}
            </p>
          )}
        </div>
      </Reveal>

      <Reveal delay={700}>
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
                "Simpan produk"
              )}
            </span>
          </button>
        </div>
      </Reveal>
    </form>
  );
}