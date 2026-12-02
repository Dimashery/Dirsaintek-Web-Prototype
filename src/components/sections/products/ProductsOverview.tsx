import { Reveal } from "@/components/motion/Reveal";
import { ProductStats } from "./ProductStats";
import { ProductsCatalog } from "./ProductsCatalog";
import { ProductsHeading } from "./ProductsHeading";

export function ProductsOverview() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <ProductsHeading />
      <ProductStats />
      <Reveal delay={600}>
        <ProductsCatalog />
      </Reveal>
    </div>
  );
}