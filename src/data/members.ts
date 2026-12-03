import { formatDate } from "@/lib/format";
import type { MemberRecord, MemberRole, MemberStatus } from "@/types/member";

export const memberUnits = [
  "Teknologi Lingkungan",
  "Teknologi Pertanian",
  "Pendidikan Sains",
  "Material Berkelanjutan",
  "Teknologi Informasi",
  "Energi Terbarukan",
  "Mitigasi Bencana",
  "Sains Digital",
];

export const memberRoles: MemberRole[] = [
  "Ketua Tim",
  "Peneliti",
  "Koordinator",
  "Teknisi",
  "Staf Administrasi",
];

/* 6 anggota pertama persis seperti di desain */
const featured: MemberRecord[] = [
  { id: "AGT-2026-001", code: "AGT-2026-001", name: "Ahmad Fauzi", email: "ahmad.fauzi@dirsaintek.id", unit: "Teknologi Lingkungan", role: "Ketua Tim", joined: "12 Jul 2026", status: "Aktif" },
  { id: "AGT-2026-002", code: "AGT-2026-002", name: "Siti Rahma", email: "siti.rahma@dirsaintek.id", unit: "Teknologi Pertanian", role: "Ketua Tim", joined: "14 Jul 2026", status: "Aktif" },
  { id: "AGT-2026-003", code: "AGT-2026-003", name: "Budi Santoso", email: "budi.santoso@dirsaintek.id", unit: "Pendidikan Sains", role: "Peneliti", joined: "18 Jul 2026", status: "Aktif" },
  { id: "AGT-2026-004", code: "AGT-2026-004", name: "Dewi Lestari", email: "dewi.lestari@dirsaintek.id", unit: "Teknologi Pertanian", role: "Peneliti", joined: "22 Agu 2026", status: "Aktif" },
  { id: "AGT-2026-005", code: "AGT-2026-005", name: "Rizky Pratama", email: "rizky.pratama@dirsaintek.id", unit: "Material Berkelanjutan", role: "Peneliti", joined: "05 Sep 2026", status: "Nonaktif" },
  { id: "AGT-2026-006", code: "AGT-2026-006", name: "Nadia Putri", email: "nadia.putri@dirsaintek.id", unit: "Teknologi Informasi", role: "Koordinator", joined: "10 Sep 2026", status: "Aktif" },
];

/* 78 anggota sisanya dibuat otomatis dari bahan di bawah ini */
const firstNames = ["Andi", "Bagus", "Citra", "Dimas", "Elsa", "Farhan", "Gita", "Hasan", "Indah", "Joko"];
const lastNames = ["Wijaya", "Saputra", "Kusuma", "Hidayat", "Rahayu", "Firmansyah", "Utami", "Setiawan"];

const rolePattern: MemberRole[] = [
  "Peneliti", "Peneliti", "Teknisi", "Koordinator",
  "Peneliti", "Staf Administrasi", "Ketua Tim", "Peneliti",
];

const GENERATED = 78;

/* Tanpa Math.random, supaya server dan browser menampilkan data yang sama.
   11 dan 78 tidak punya faktor persekutuan, jadi (i * 11) % 78 memuat tiap
   angka 0-77 tepat satu kali. Angka di bawah 11 ada 11 buah, jadi hasil pasti:
   11 Nonaktif + 67 Aktif. Ditambah 1 Nonaktif + 5 Aktif dari 6 anggota
   pertama = 12 Nonaktif dan 72 Aktif. */
function statusFor(index: number): MemberStatus {
  return (index * 11) % GENERATED < 11 ? "Nonaktif" : "Aktif";
}

const generated: MemberRecord[] = Array.from({ length: GENERATED }, (_, i) => {
  // Kombinasi (i % 10, i / 10) unik untuk i = 0..77, jadi nama dan email tidak kembar
  const name = `${firstNames[i % 10]} ${lastNames[Math.floor(i / 10) % 8]}`;
  const code = `AGT-2026-${String(7 + i).padStart(3, "0")}`; // 007 naik sampai 084

  return {
    id: code,
    code,
    name,
    email: `${name.toLowerCase().replace(" ", ".")}@dirsaintek.id`,
    unit: memberUnits[(i * 3) % memberUnits.length], // 3 dan 8 koprima: semua unit muncul
    role: rolePattern[i % rolePattern.length],
    joined: formatDate(new Date(Date.UTC(2026, 8, 12 + i))), // maju sehari per baris dari 12 Sep
    status: statusFor(i),
  };
});

export const members: MemberRecord[] = [...featured, ...generated];

/* Dipakai oleh kartu ringkasan dan label tab, jadi angkanya tidak ditulis manual */
export const memberCounts = {
  total: members.length,
  Aktif: members.filter((item) => item.status === "Aktif").length,
  Nonaktif: members.filter((item) => item.status === "Nonaktif").length,
  units: new Set(members.map((item) => item.unit)).size,
};