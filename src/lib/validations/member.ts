import { z } from "zod";
import { memberRoles, memberUnits } from "@/data/members";
import type { MemberRole } from "@/types/member";

export const memberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(60, "Nama maksimal 60 karakter."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Email wajib diisi.")
    .max(120, "Email terlalu panjang.")
    .email("Format email tidak valid."),
  unit: z.string().refine((value) => memberUnits.includes(value), "Pilih unit kerja."),
  role: z
    .string()
    .refine((value) => memberRoles.includes(value as MemberRole), "Pilih peran."),
  status: z.string().refine((value) => value === "Aktif" || value === "Nonaktif", "Pilih status."),
});