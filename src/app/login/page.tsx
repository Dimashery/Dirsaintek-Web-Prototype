import type { Metadata } from "next";
import { LoginBrandPanel } from "@/components/sections/login/LoginBrandPanel";
import { LoginFormPanel } from "@/components/sections/login/LoginFormPanel";

export const metadata: Metadata = {
  title: "Masuk",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh">
      <LoginBrandPanel />
      <LoginFormPanel />
    </main>
  );
}