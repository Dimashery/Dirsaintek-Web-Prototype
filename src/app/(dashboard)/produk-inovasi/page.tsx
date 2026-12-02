import type { Metadata } from "next";
import { ProductsOverview } from "@/components/sections/products/ProductsOverview";

export const metadata: Metadata = {
  title: "Produk Inovasi",
};

export default function ProductsPage() {
  return <ProductsOverview />;
}