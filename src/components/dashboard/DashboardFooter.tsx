import { dashboardMeta } from "@/data/dashboard";

export function DashboardFooter() {
  return (
    <footer className="flex flex-col gap-1 px-4 pb-6 pt-2 text-[0.65rem] text-slate-400 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
      <p>© {new Date().getFullYear()} Dirsaintek. Seluruh hak cipta dilindungi.</p>
      <p>{dashboardMeta.updatedAt}</p>
    </footer>
  );
}