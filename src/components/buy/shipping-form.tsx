"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Shipping = {
  nama: string;
  telepon: string;
  email: string;
  provinsi: string;
  kota: string;
  kecamatan: string;
  kodePos: string;
  alamat: string;
  catatan: string;
};

export const EMPTY_SHIPPING: Shipping = {
  nama: "",
  telepon: "",
  email: "",
  provinsi: "",
  kota: "",
  kecamatan: "",
  kodePos: "",
  alamat: "",
  catatan: "",
};

export type ShippingErrors = Partial<Record<keyof Shipping, string>>;

export function validateShipping(s: Shipping): ShippingErrors {
  const e: ShippingErrors = {};
  if (s.nama.trim().length < 3) e.nama = "Nama penerima minimal 3 karakter.";
  if (!/^(\+62|62|0)8\d{7,12}$/.test(s.telepon.replace(/[\s-]/g, "")))
    e.telepon = "Gunakan nomor HP Indonesia, mis. 08123456789.";
  if (!/^\S+@\S+\.\S+$/.test(s.email.trim()))
    e.email = "Email tidak valid. Kode boneka dikirim ke sini.";
  if (!s.provinsi.trim()) e.provinsi = "Provinsi wajib diisi.";
  if (!s.kota.trim()) e.kota = "Kota/kabupaten wajib diisi.";
  if (!s.kecamatan.trim()) e.kecamatan = "Kecamatan wajib diisi.";
  if (!/^\d{5}$/.test(s.kodePos.trim())) e.kodePos = "Kode pos terdiri dari 5 angka.";
  if (s.alamat.trim().length < 10)
    e.alamat = "Tulis alamat selengkap mungkin (jalan, nomor, RT/RW).";
  return e;
}

const inputCls =
  "w-full border border-white/10 bg-well px-3 py-2.5 text-sm text-white placeholder:text-ash outline-none transition-colors focus:border-cyber focus:shadow-[0_0_14px_rgba(0,240,255,0.25)] clip-chamfer-sm";

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-blaze">{error}</span>}
    </label>
  );
}

export function ShippingForm({
  value,
  errors,
  onChange,
}: {
  value: Shipping;
  errors: ShippingErrors;
  onChange: (next: Shipping) => void;
}) {
  const set =
    (key: keyof Shipping) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ ...value, [key]: ev.target.value });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Nama penerima" error={errors.nama}>
        <input className={inputCls} value={value.nama} onChange={set("nama")} autoComplete="name" placeholder="Nama sesuai KTP/kurir" />
      </Field>
      <Field label="No. HP / WhatsApp" error={errors.telepon}>
        <input className={inputCls} value={value.telepon} onChange={set("telepon")} autoComplete="tel" inputMode="tel" placeholder="08123456789" />
      </Field>
      <Field label="Email (tujuan kode boneka)" error={errors.email} className="sm:col-span-2">
        <input className={inputCls} type="email" value={value.email} onChange={set("email")} autoComplete="email" placeholder="kamu@email.com" />
      </Field>
      <Field label="Provinsi" error={errors.provinsi}>
        <input className={inputCls} value={value.provinsi} onChange={set("provinsi")} autoComplete="address-level1" placeholder="Jawa Timur" />
      </Field>
      <Field label="Kota / Kabupaten" error={errors.kota}>
        <input className={inputCls} value={value.kota} onChange={set("kota")} autoComplete="address-level2" placeholder="Surabaya" />
      </Field>
      <Field label="Kecamatan" error={errors.kecamatan}>
        <input className={inputCls} value={value.kecamatan} onChange={set("kecamatan")} placeholder="Gubeng" />
      </Field>
      <Field label="Kode pos" error={errors.kodePos}>
        <input className={inputCls} value={value.kodePos} onChange={set("kodePos")} autoComplete="postal-code" inputMode="numeric" maxLength={5} placeholder="60281" />
      </Field>
      <Field label="Alamat lengkap" error={errors.alamat} className="sm:col-span-2">
        <textarea className={cn(inputCls, "min-h-24 resize-y")} value={value.alamat} onChange={set("alamat")} autoComplete="street-address" placeholder="Nama jalan, nomor rumah, RT/RW, patokan" />
      </Field>
      <Field label="Catatan untuk kurir (opsional)" className="sm:col-span-2">
        <input className={inputCls} value={value.catatan} onChange={set("catatan")} placeholder="Titip di satpam, pagar hitam, dll." />
      </Field>
    </div>
  );
}
