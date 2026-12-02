import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-6 text-center text-white">
      <div>
        <h1 className="text-3xl font-bold">404</h1>
        <p className="mt-2 text-sm text-white/60">Halaman tidak ditemukan.</p>
        <Link href="/login" className="mt-6 inline-block rounded-full bg-mint px-6 py-2.5 text-sm font-semibold text-navy">
          Kembali ke login
        </Link>
      </div>
    </main>
  );
}