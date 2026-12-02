"use server";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";
import { loginSchema } from "@/lib/validations/auth";
import { checkRateLimit, clearAttempts, registerFailure } from "@/lib/security/rate-limit";

export type LoginState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message?: string;
      email?: string; // dikembalikan agar kolom email tidak ikut terhapus
      fieldErrors?: { email?: string; password?: string };
    };

const GENERIC_ERROR = "Email atau kata sandi salah.";

// Hash dulu supaya panjang sama, lalu bandingkan dengan cara yang aman
function safeEqual(a: string, b: string) {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // 1. Honeypot: kolom tersembunyi ini hanya diisi bot
  if (formData.get("website")) {
    return { status: "error", message: GENERIC_ERROR };
  }

  // 2. Batasi percobaan per alamat IP
  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return {
      status: "error",
      message: `Terlalu banyak percobaan. Coba lagi dalam ${limit.retryAfterMin} menit.`,
    };
  }

  // 3. Validasi ulang di server
  const rawEmail = String(formData.get("email") ?? "");
  const parsed = loginSchema.safeParse({
    email: rawEmail,
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      email: rawEmail,
      fieldErrors: {
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      },
    };
  }

  // 4. Simulasi pengecekan akun (nanti diganti database + hash password)
  await new Promise((resolve) => setTimeout(resolve, 700));

  const demoEmail = process.env.DEMO_ADMIN_EMAIL ?? "";
  const demoPassword = process.env.DEMO_ADMIN_PASSWORD ?? "";
  const valid =
    demoEmail !== "" &&
    demoPassword !== "" && // jika .env kosong, login selalu gagal (aman)
    safeEqual(parsed.data.email, demoEmail.toLowerCase()) &&
    safeEqual(parsed.data.password, demoPassword);

  if (!valid) {
    registerFailure(ip);
    return { status: "error", email: rawEmail, message: GENERIC_ERROR };
  }

  clearAttempts(ip);
    redirect("/dashboard");
}