export type MemberStatus = "Aktif" | "Nonaktif";

export type MemberRole =
  | "Ketua Tim"
  | "Peneliti"
  | "Koordinator"
  | "Teknisi"
  | "Staf Administrasi";

export type MemberRecord = {
  id: string;
  code: string; // contoh: AGT-2026-001
  name: string;
  email: string;
  unit: string; // unit kerja
  role: MemberRole;
  joined: string; // tanggal bergabung
  status: MemberStatus;
};