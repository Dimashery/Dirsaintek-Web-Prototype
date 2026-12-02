import type { IconType } from "react-icons";
import {
  LuBox,
  LuCircleHelp,
  LuFileText,
  LuLayoutDashboard,
  LuSettings,
  LuUsers,
  LuWallet,
} from "react-icons/lu";

export type NavItem = {
  label: string;
  href: string;
  Icon: IconType;
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: "Menu utama",
    items: [
      { label: "Dashboard", href: "/dashboard", Icon: LuLayoutDashboard },
      { label: "Laporan Pengajuan", href: "/laporan-pengajuan", Icon: LuFileText },
      { label: "Laporan Keuangan", href: "/laporan-keuangan", Icon: LuWallet },
      { label: "Produk Inovasi", href: "/produk-inovasi", Icon: LuBox },
      { label: "Nama Anggota", href: "/anggota", Icon: LuUsers },
    ],
  },
  {
    title: "Preferensi",
    items: [
      { label: "Pengaturan", href: "/pengaturan", Icon: LuSettings },
      { label: "Pusat Bantuan", href: "/pusat-bantuan", Icon: LuCircleHelp },
    ],
  },
];

const allNavItems = navGroups.flatMap((group) => group.items);

// Cocok untuk "/pengaturan" maupun "/pengaturan/akun" (halaman turunan)
export function findNavItem(pathname: string) {
  return allNavItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}