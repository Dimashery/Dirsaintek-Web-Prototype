"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LuX } from "react-icons/lu";
import { SlideText } from "@/components/motion/SlideText";

const CLOSE_MS = 350; // samakan dengan durasi liquid-out di globals.css

type ModalProps = {
  eyebrow: string;
  title: string;
  description: string;
  onClose: () => void;
  // children berupa fungsi, supaya isi modal bisa ikut memakai animasi tutup
  children: (close: () => void) => ReactNode;
};

export function Modal({ eyebrow, title, description, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  // Mainkan animasi keluar dulu, baru benar-benar tutup
  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_MS);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal(); // top layer + kunci fokus + halaman belakang tidak bisa diklik
    dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    return () => {
      if (dialog.open) dialog.close(); // mengembalikan fokus ke tombol pembuka
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      // Tombol Esc: batalkan penutupan instan bawaan, pakai animasi kita
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      // Klik di area gelap (bukan di dalam kartu) menutup modal
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] max-w-lg bg-transparent p-0 backdrop:bg-navy/50 backdrop:backdrop-blur-sm motion-reduce:backdrop:animate-none ${
        closing ? "backdrop:animate-fade-out" : "backdrop:animate-fade-in"
      }`}
    >
      <div
        className={`max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl motion-reduce:animate-none ${
          closing ? "animate-liquid-out" : "animate-liquid-in"
        }`}
      >
        {/* Header navy dengan blob cair */}
        <div className="relative overflow-hidden bg-navy px-6 pb-6 pt-7 text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-10 -top-16 size-48 animate-blob bg-mint/25 blur-3xl motion-reduce:animate-none" />
            <div
              className="absolute -bottom-20 -left-10 size-44 animate-blob bg-brand/50 blur-3xl motion-reduce:animate-none"
              style={{ animationDelay: "-9s" }}
            />
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Tutup"
            className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
          >
            <LuX aria-hidden />
          </button>

          <div className="relative pr-10">
            <SlideText delay={200} className="text-[0.65rem] font-semibold uppercase tracking-wider text-mint">
              {eyebrow}
            </SlideText>
            <SlideText as="h2" delay={300} className="mt-1 text-2xl font-bold tracking-tight">
              {title}
            </SlideText>
            <SlideText as="p" delay={420} className="mt-1 text-sm text-white/60">
              {description}
            </SlideText>
          </div>
        </div>

        <div className="p-6">{children(requestClose)}</div>
      </div>
    </dialog>
  );
}