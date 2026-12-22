export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const fullNumber = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
const compactNumber = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

/** Rupiah penuh untuk nominal biasa: `Rp 200.000`. */
export function formatRupiah(n: number) {
  return "Rp " + fullNumber.format(n);
}

/** Rupiah ringkas untuk angka besar di tabel: `Rp 8,8 M` (miliar), `jt`, `rb`. */
export function formatRupiahShort(n: number) {
  const abs = Math.abs(n);
  if (abs >= 1e12) return "Rp " + compactNumber.format(n / 1e12) + " T";
  if (abs >= 1e9) return "Rp " + compactNumber.format(n / 1e9) + " M";
  if (abs >= 1e6) return "Rp " + compactNumber.format(n / 1e6) + " jt";
  if (abs >= 1e3) return "Rp " + compactNumber.format(n / 1e3) + " rb";
  return "Rp " + compactNumber.format(n);
}
