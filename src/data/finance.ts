import { formatDate } from "@/lib/format";
import type { TransactionRecord, TransactionType } from "@/types/finance";

export const budget = {
  total: 1_800_000_000,
  realized: 1_280_000_000,
  period: "Juli – Desember 2026",
};

/* 6 baris pertama persis seperti di desain */
const featured: TransactionRecord[] = [
  { id: "TRX-2026-0096", code: "TRX-2026-0096", title: "Pengadaan Sensor Kualitas Air", method: "Transfer bank", person: "Ahmad Fauzi", unit: "Teknologi Lingkungan", type: "Pengeluaran", date: "01 Des 2026", amount: 24_500_000, complete: true },
  { id: "TRX-2026-0095", code: "TRX-2026-0095", title: "Pencairan Hibah Inovasi Tahap II", method: "Transfer bank", person: "Siti Rahma", unit: "Teknologi Pertanian", type: "Penerimaan", date: "30 Nov 2026", amount: 150_000_000, complete: true },
  { id: "TRX-2026-0094", code: "TRX-2026-0094", title: "Pengujian Prototipe Pengering", method: "Transfer bank", person: "Siti Rahma", unit: "Teknologi Pertanian", type: "Pengeluaran", date: "29 Nov 2026", amount: 12_750_000, complete: true },
  { id: "TRX-2026-0093", code: "TRX-2026-0093", title: "Workshop Pengembangan Produk", method: "Transfer bank", person: "Budi Santoso", unit: "Pendidikan Sains", type: "Pengeluaran", date: "28 Nov 2026", amount: 8_500_000, complete: true },
  { id: "TRX-2026-0092", code: "TRX-2026-0092", title: "Lisensi Platform Riset", method: "Transfer bank", person: "Nadia Putri", unit: "Teknologi Informasi", type: "Pengeluaran", date: "27 Nov 2026", amount: 6_200_000, complete: true },
  { id: "TRX-2026-0091", code: "TRX-2026-0091", title: "Sertifikasi Produk Inovasi", method: "Transfer bank", person: "Dewi Lestari", unit: "Teknologi Pertanian", type: "Pengeluaran", date: "26 Nov 2026", amount: 15_000_000, complete: true },
];

/* 90 baris sisanya dibuat otomatis dari bahan di bawah ini */
const expenseTitles = [
  "Pembelian Bahan Prototipe", "Sewa Laboratorium Uji", "Biaya Perjalanan Survei Lapangan",
  "Honor Narasumber Pelatihan", "Pengadaan Perangkat IoT", "Pencetakan Materi Edukasi",
  "Langganan Layanan Cloud", "Perawatan Peralatan Riset", "Publikasi Jurnal Ilmiah",
  "Konsumsi Rapat Koordinasi", "Pengiriman Sampel Uji", "Pembuatan Dokumentasi Video",
];
const incomeTitles = [
  "Dana Pendamping Mitra Industri", "Pencairan Hibah Inovasi Tahap I",
  "Dana Kerja Sama Riset", "Pendapatan Lisensi Produk",
];
const methods = ["Transfer bank", "Kas kecil", "Virtual account"];
const people = [
  { name: "Ahmad Fauzi", unit: "Teknologi Lingkungan" },
  { name: "Siti Rahma", unit: "Teknologi Pertanian" },
  { name: "Budi Santoso", unit: "Pendidikan Sains" },
  { name: "Dewi Lestari", unit: "Teknologi Pertanian" },
  { name: "Nadia Putri", unit: "Teknologi Informasi" },
  { name: "Rizky Pratama", unit: "Material Berkelanjutan" },
  { name: "Rina Maharani", unit: "Energi Terbarukan" },
  { name: "Eko Prasetyo", unit: "Teknologi Informasi" },
];

const GENERATED = 90;

/* Tanpa Math.random, supaya server dan browser menampilkan data yang sama.
   Angka 11 dan 13 tidak punya faktor persekutuan dengan 90, jadi hasil
   (i * 11) % 90 dan (i * 13) % 90 memuat tiap angka 0-89 tepat satu kali.
   Hasil pasti: 20 penerimaan dan tepat 6 transaksi belum lengkap. */
const generated: TransactionRecord[] = Array.from({ length: GENERATED }, (_, i) => {
  const code = `TRX-2026-${String(GENERATED - i).padStart(4, "0")}`; // 0090 turun sampai 0001
  const type: TransactionType = (i * 11) % GENERATED < 20 ? "Penerimaan" : "Pengeluaran";
  const person = people[(i * 5) % people.length];

  return {
    id: code,
    code,
    title:
      type === "Penerimaan"
        ? incomeTitles[i % incomeTitles.length]
        : expenseTitles[i % expenseTitles.length],
    method: type === "Penerimaan" ? "Transfer bank" : methods[i % methods.length],
    person: person.name,
    unit: person.unit,
    type,
    date: formatDate(new Date(Date.UTC(2026, 10, 25 - i))), // mundur sehari per baris
    amount:
      type === "Penerimaan"
        ? 25_000_000 + ((i * 31) % 25) * 5_000_000
        : 500_000 + ((i * 7919) % 480) * 50_000,
    complete: (i * 13) % GENERATED >= 6,
  };
});

export const transactions: TransactionRecord[] = [...featured, ...generated];

export const financeCounts = {
  total: transactions.length,
  incomplete: transactions.filter((item) => !item.complete).length,
};