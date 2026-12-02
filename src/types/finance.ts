export type TransactionType = "Pengeluaran" | "Penerimaan";

export type TransactionRecord = {
  id: string;
  code: string; // contoh: TRX-2026-0096
  title: string;
  method: string; // contoh: Transfer bank
  person: string; // penanggung jawab
  unit: string;
  type: TransactionType;
  date: string;
  amount: number; // dalam rupiah, angka mentah
  complete: boolean; // false = dokumen pendukung belum lengkap
};