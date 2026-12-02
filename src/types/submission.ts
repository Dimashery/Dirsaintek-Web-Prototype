import type { SubmissionStatus } from "@/types/dashboard";

export type SubmissionCategory =
  | "Teknologi"
  | "Pertanian"
  | "Pendidikan"
  | "Lingkungan";

export type SubmissionRecord = {
  id: string;
  code: string; // contoh: PGJ-2026-0128
  title: string;
  requester: string;
  unit: string; // unit kerja pengusul
  category: SubmissionCategory;
  date: string;
  status: SubmissionStatus; // dipakai ulang dari tipe dashboard
};