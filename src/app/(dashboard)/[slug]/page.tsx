import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PagePlaceholder } from "@/components/sections/dashboard/PagePlaceholder";
import { findNavItem } from "@/data/dashboard-navigation";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return { title: findNavItem(`/${slug}`)?.label ?? "Halaman" };
}

export default async function DashboardSubPage({ params }: PageProps) {
  const { slug } = await params;
  const item = findNavItem(`/${slug}`);
  if (!item) notFound();

  return <PagePlaceholder title={item.label} />;
}