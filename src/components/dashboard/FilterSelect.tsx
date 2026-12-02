import { LuChevronDown } from "react-icons/lu";

type Option = { value: string; label: string };

type FilterSelectProps = {
  id: string;
  label: string; // dibaca pembaca layar, tidak tampil di layar
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
};

export function FilterSelect({
  id,
  label,
  value,
  options,
  onChange,
  className = "",
}: FilterSelectProps) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {/* <select> asli: otomatis bisa dipakai keyboard dan nyaman di HP */}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-4 pr-10 text-xs text-navy outline-none transition hover:border-slate-300 focus:border-brand focus:ring-4 focus:ring-brand/15"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <LuChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
      />
    </div>
  );
}