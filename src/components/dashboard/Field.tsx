import type { ReactNode } from "react";
import { labelClass } from "./styles";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  count?: string;
  children: ReactNode;
};

/* Pembungkus: label + isi + pesan error + penghitung karakter.
   Pesan error memakai id `${id}-error`, supaya bisa dihubungkan lewat aria-describedby. */
export function Field({ id, label, error, count, children }: FieldProps) {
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