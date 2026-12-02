"use client";

import Image from "next/image";
import { useState } from "react";
import { LuBox } from "react-icons/lu";

type ProductImageProps = {
  src?: string;
  alt: string;
};

export function ProductImage({ src, alt }: ProductImageProps) {
  // true jika file foto tidak ditemukan, supaya tidak tampil ikon gambar rusak
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid size-full place-items-center bg-linear-to-br from-brand/15 via-mint/10 to-slate-100 text-brand/40"
      >
        <LuBox aria-hidden className="size-12" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
      onError={() => setFailed(true)}
      // Zoom saat kartu di-hover. `group` dipasang di ProductCard.
      className="object-cover transition-transform duration-1000 ease-liquid group-hover:scale-105 motion-reduce:transition-none"
    />
  );
}