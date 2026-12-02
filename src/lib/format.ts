const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// "01 Des 2026"
export function formatDate(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${day} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

// 24500000 → "Rp24.500.000" (titik tiap 3 digit, ditulis manual agar
// hasilnya selalu sama di server dan browser)
export function formatRupiah(value: number) {
  return `Rp${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

// 1800000000 → "Rp1,80 M", 520000000 → "Rp520 Jt"
export function formatRupiahCompact(value: number) {
  if (value >= 1_000_000_000) {
    return `Rp${(value / 1_000_000_000).toFixed(2).replace(".", ",")} M`;
  }
  return `Rp${Math.round(value / 1_000_000)} Jt`;
}