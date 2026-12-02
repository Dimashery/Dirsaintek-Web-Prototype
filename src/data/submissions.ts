import type { SubmissionStatus } from "@/types/dashboard";
import type { SubmissionCategory, SubmissionRecord } from "@/types/submission";

export const submissionCategories: SubmissionCategory[] = [
  "Teknologi",
  "Pertanian",
  "Pendidikan",
  "Lingkungan",
];

/* 6 baris pertama persis seperti di desain */
const featured: SubmissionRecord[] = [
  { id: "PGJ-2026-0128", code: "PGJ-2026-0128", title: "Sistem Monitoring Kualitas Air", requester: "Ahmad Fauzi", unit: "Teknologi Lingkungan", category: "Teknologi", date: "01 Des 2026", status: "Ditinjau" },
  { id: "PGJ-2026-0127", code: "PGJ-2026-0127", title: "Pengering Hasil Panen Pintar", requester: "Siti Rahma", unit: "Teknologi Pertanian", category: "Pertanian", date: "30 Nov 2026", status: "Disetujui" },
  { id: "PGJ-2026-0126", code: "PGJ-2026-0126", title: "Platform Edukasi Sains", requester: "Budi Santoso", unit: "Pendidikan Sains", category: "Pendidikan", date: "28 Nov 2026", status: "Revisi" },
  { id: "PGJ-2026-0125", code: "PGJ-2026-0125", title: "Sensor Irigasi Otomatis", requester: "Dewi Lestari", unit: "Teknologi Pertanian", category: "Pertanian", date: "27 Nov 2026", status: "Disetujui" },
  { id: "PGJ-2026-0124", code: "PGJ-2026-0124", title: "Bioplastik Berbasis Rumput Laut", requester: "Rizky Pratama", unit: "Material Berkelanjutan", category: "Lingkungan", date: "26 Nov 2026", status: "Ditinjau" },
  { id: "PGJ-2026-0123", code: "PGJ-2026-0123", title: "Sistem Deteksi Dini Banjir", requester: "Nadia Putri", unit: "Teknologi Lingkungan", category: "Teknologi", date: "25 Nov 2026", status: "Disetujui" },
];

/* 122 baris sisanya dibuat otomatis dari bahan di bawah ini */
const templates: Pick<SubmissionRecord, "title" | "category" | "unit">[] = [
  { title: "Aplikasi Pemantau Kualitas Udara", category: "Teknologi", unit: "Teknologi Lingkungan" },
  { title: "Alat Penyaring Air Tenaga Surya", category: "Lingkungan", unit: "Teknologi Lingkungan" },
  { title: "Platform Belajar Robotika", category: "Pendidikan", unit: "Pendidikan Sains" },
  { title: "Sistem Panen Hidroponik Otomatis", category: "Pertanian", unit: "Teknologi Pertanian" },
  { title: "Kemasan Ramah Lingkungan", category: "Lingkungan", unit: "Material Berkelanjutan" },
  { title: "Drone Pemetaan Lahan", category: "Teknologi", unit: "Teknologi Pertanian" },
  { title: "Portal Data Riset Terbuka", category: "Pendidikan", unit: "Pendidikan Sains" },
  { title: "Mesin Pengolah Limbah Organik", category: "Lingkungan", unit: "Teknologi Lingkungan" },
  { title: "Sensor Kelembapan Tanah", category: "Pertanian", unit: "Teknologi Pertanian" },
  { title: "Simulator Fisika Interaktif", category: "Pendidikan", unit: "Pendidikan Sains" },
  { title: "Pembangkit Mikrohidro Desa", category: "Teknologi", unit: "Energi Terbarukan" },
  { title: "Aplikasi Pelacak Hasil Tani", category: "Pertanian", unit: "Teknologi Pertanian" },
];

const requesters = [
  "Rina Maharani", "Eko Prasetyo", "Laila Nurhaliza", "Fajar Nugroho", "Maya Anggraini",
  "Yoga Permana", "Intan Sari", "Hendra Wijaya", "Putri Amelia", "Rafi Kurniawan",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const GENERATED = 122;

function formatDate(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${day} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/* Status tersebar rata tapi hasilnya selalu sama (tanpa Math.random, supaya
   server dan browser menampilkan data yang persis sama).
   37 dan 122 tidak punya faktor persekutuan, jadi tiap angka 0-121 muncul
   tepat satu kali. Hasil: 83 Disetujui + 26 Ditinjau + 13 Revisi. */
function statusFor(index: number): SubmissionStatus {
  const rank = (index * 37) % GENERATED;
  if (rank < 83) return "Disetujui";
  if (rank < 109) return "Ditinjau";
  return "Revisi";
}

const generated: SubmissionRecord[] = Array.from({ length: GENERATED }, (_, i) => {
  const code = `PGJ-2026-${String(GENERATED - i).padStart(4, "0")}`; // 0122 turun sampai 0001
  return {
    id: code,
    code,
    ...templates[i % templates.length],
    requester: requesters[(i * 7) % requesters.length],
    date: formatDate(new Date(Date.UTC(2026, 10, 24 - i))), // mundur sehari per baris
    status: statusFor(i),
  };
});

export const submissions: SubmissionRecord[] = [...featured, ...generated];

/* Dipakai oleh kartu ringkasan dan label tab, jadi angkanya tidak perlu ditulis manual */
export const submissionCounts: Record<"total" | SubmissionStatus, number> = {
  total: submissions.length,
  Disetujui: submissions.filter((item) => item.status === "Disetujui").length,
  Ditinjau: submissions.filter((item) => item.status === "Ditinjau").length,
  Revisi: submissions.filter((item) => item.status === "Revisi").length,
};