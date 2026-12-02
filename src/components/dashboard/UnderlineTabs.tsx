type TabItem<T extends string> = { key: T; label: string };

type UnderlineTabsProps<T extends string> = {
  tabs: TabItem<T>[];
  active: T;
  onChange: (key: T) => void;
  ariaLabel: string;
};

/* <T extends string> artinya: tipe key ditentukan oleh pemakainya, misalnya
   "Semua" | "Pengeluaran". Jadi satu komponen cocok untuk semua halaman. */
export function UnderlineTabs<T extends string>({
  tabs,
  active,
  onChange,
  ariaLabel,
}: UnderlineTabsProps<T>) {
  return (
    <div className="border-b border-slate-200 px-5 md:px-6">
      <div role="group" aria-label={ariaLabel} className="flex gap-8 overflow-x-auto">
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
              {tab.label}
              {/* Garis hijau melebar dari kiri saat aktif */}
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