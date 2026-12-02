import { z } from "zod";
import { submissionCategories } from "@/data/submissions";
import type { SubmissionCategory } from "@/types/submission";

export const submissionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Judul minimal 5 karakter.")
    .max(100, "Judul maksimal 100 karakter."),
  category: z
    .string()
    .refine((value) => submissionCategories.includes(value as SubmissionCategory), "Pilih kategori."),
  requester: z
    .string()
    .trim()
    .min(2, "Nama pengusul minimal 2 karakter.")
    .max(60, "Nama pengusul maksimal 60 karakter."),
  unit: z
    .string()
    .trim()
    .min(2, "Unit kerja minimal 2 karakter.")
    .max(60, "Unit kerja maksimal 60 karakter."),
  description: z
    .string()
    .trim()
    .min(20, "Deskripsi minimal 20 karakter.")
    .max(300, "Deskripsi maksimal 300 karakter."),
});