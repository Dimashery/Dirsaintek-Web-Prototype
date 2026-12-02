import { z } from "zod";
import { productCategories } from "@/data/products";
import type { ProductCategory } from "@/types/product";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_MB = 2;

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(5, "Nama produk minimal 5 karakter.")
    .max(80, "Nama produk maksimal 80 karakter."),
  category: z
    .string()
    .refine((value) => productCategories.includes(value as ProductCategory), "Pilih kategori."),
  tkt: z.string().regex(/^[1-9]$/, "Pilih tingkat TKT."),
  inventor: z
    .string()
    .trim()
    .min(2, "Nama inventor minimal 2 karakter.")
    .max(60, "Nama inventor maksimal 60 karakter."),
  team: z
    .string()
    .trim()
    .min(2, "Nama tim minimal 2 karakter.")
    .max(60, "Nama tim maksimal 60 karakter."),
  description: z
    .string()
    .trim()
    .min(20, "Deskripsi minimal 20 karakter.")
    .max(300, "Deskripsi maksimal 300 karakter."),
});