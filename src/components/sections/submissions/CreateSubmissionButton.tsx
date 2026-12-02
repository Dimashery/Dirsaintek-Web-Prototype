"use client";

import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { Modal } from "@/components/dashboard/Modal";
import { CreateSubmissionForm } from "./CreateSubmissionForm";

export function CreateSubmissionButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group relative flex h-11 items-center overflow-hidden rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-transform duration-500 ease-liquid active:scale-[0.98]"
      >
        {/* Lingkaran yang membesar saat hover */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-brand-dark transition-transform duration-700 ease-liquid group-hover:scale-[8] motion-reduce:transition-none"
        />
        <span className="relative flex items-center gap-2">
          <LuPlus aria-hidden />
          Buat pengajuan
        </span>
      </button>

      {/* Dipasang hanya saat terbuka, jadi animasi masuk berulang tiap dibuka */}
      {open && (
        <Modal
          eyebrow="Pengajuan baru"
          title="Buat pengajuan"
          description="Isi data berikut untuk mengajukan inovasi baru."
          onClose={() => setOpen(false)}
        >
          {(close) => <CreateSubmissionForm onClose={close} />}
        </Modal>
      )}
    </>
  );
}