import type { SubmissionStatus } from "@/types/dashboard";

export type StatusTab = "Semua" | SubmissionStatus;

type SubmissionTabsProps = {
  active: StatusTab;
  counts: Record<"total" | SubmissionStatus, number>;
  onChange: (tab: StatusTab) => void;
};

const tabs: { key: StatusTab; label: string }[] = [
  { key: "Semua", label: "Semua pengajuan" },
  { key: "Ditinjau", label: "Ditinjau" },
  { key: "Disetujui", label: "Disetujui" },
  { key: "Revisi", label: "Revisi" },
];

export function SubmissionTabs({ active, counts, onChange }: SubmissionTabsProps) {
  return (
    <div className="border-b border-slate-200 px-5 md:px-6">
      <div role="group" aria-label="Filter status pengajuan" className="flex gap-8 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(tab.key)}
              className={`relative shrink-0 whitespace-nowrap py-4 text-sm transition-colors duration-500 ${
                isActive ? "font-semibold text-navy" : "text-slate-500 hover:text-navy"
              }`}
            >
              {tab.key === "Semua" ? tab.label : `${tab.label} (${counts[tab.key]})`}
              {/* Garis hijau melebar dari kiri saat aktif, menyusut saat tidak */}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand transition-transform duration-700 ease-liquid motion-reduce:transition-none ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}