"use client";

import { useState } from "react";
import Link from "next/link";
import { ChamferBox } from "@/components/chamfer-box";
import { Skyline } from "@/components/hero";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { BonekaBox, EDITIONS } from "@/components/buy/boneka-box";
import {
  EMPTY_SHIPPING,
  ShippingForm,
  validateShipping,
  type Shipping,
  type ShippingErrors,
} from "@/components/buy/shipping-form";
import { cn, formatRupiah } from "@/lib/utils";

// TODO: konfirmasi pemilik produk — harga contoh UI, bukan harga transaksi.
const PRICE = 200_000;

const STEPS = ["Pilih boneka", "Isi data", "Pembayaran", "Selesai"];

const PAYMENTS = [
  { id: "qris", name: "QRIS", note: "Semua e-wallet & m-banking" },
  { id: "va", name: "Virtual Account", note: "BCA, Mandiri, BNI, BRI" },
  { id: "ewallet", name: "E-Wallet", note: "GoPay, OVO, DANA, ShopeePay" },
];

const ctaCls =
  "clip-chamfer-sm bg-gradient-to-r from-magenta to-tangerine px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-night transition-all hover:shadow-[0_0_24px_rgba(255,42,133,0.55)] disabled:opacity-50";
const ghostCls =
  "clip-chamfer-sm border border-cyber/60 bg-cyber/5 px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cyber transition-all hover:bg-cyber/15";

export function BuyBoneka() {
  const [step, setStep] = useState(0);
  const [editionId, setEditionId] = useState(EDITIONS[0].id);
  const [paused, setPaused] = useState(false);
  const [shipping, setShipping] = useState<Shipping>(EMPTY_SHIPPING);
  const [errors, setErrors] = useState<ShippingErrors>({});
  const [payment, setPayment] = useState(PAYMENTS[0].id);

  const edition = EDITIONS.find((e) => e.id === editionId) ?? EDITIONS[0];
  const go = (s: number) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitData = () => {
    const e = validateShipping(shipping);
    setErrors(e);
    if (Object.keys(e).length === 0) go(2);
  };

  return (
    <section className="relative flex-1 overflow-hidden px-4 pb-56 pt-28 sm:px-6 lg:px-8">
      <div className="starfield pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl">
        <h1 className="text-center font-display text-3xl font-black uppercase tracking-[0.14em] text-white text-glow sm:text-5xl">
          Buy Boneka
        </h1>

        <ol className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2">
          {STEPS.map((label, i) => (
            <li
              key={label}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "clip-chamfer-sm flex items-center gap-2 border px-3 py-2 font-display text-[11px] font-semibold tracking-[0.1em]",
                i === step && "border-gold bg-gold/10 text-gold",
                i < step && "border-cyber/50 text-cyber",
                i > step && "border-white/10 text-mist",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full text-[10px]",
                  i === step ? "bg-gold text-night" : "bg-white/10",
                )}
              >
                {i < step ? "✓" : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>

        <div className="mt-10">
          {step === 0 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <ChamferBox gradient="from-royal/70 to-cyber/60" glow innerClassName="p-5 sm:p-6">
                <p className="font-display text-sm font-semibold tracking-[0.12em] text-white">
                  {edition.name}
                </p>
                <BonekaBox edition={edition} paused={paused} />
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="flex items-center gap-1.5 text-xs text-cyber underline underline-offset-4"
                  >
                    {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
                    {paused ? "Putar" : "Jeda putaran"}
                  </button>
                </div>
                <div className="mt-4 flex justify-center gap-3" role="radiogroup" aria-label="Pilih edisi">
                  {EDITIONS.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      role="radio"
                      aria-checked={e.id === editionId}
                      aria-label={e.name}
                      onClick={() => setEditionId(e.id)}
                      className={cn(
                        "h-12 w-12 bg-gradient-to-br transition-all",
                        e.face,
                        e.id === editionId
                          ? "ring-2 ring-gold ring-offset-2 ring-offset-panel"
                          : "opacity-70 hover:opacity-100",
                      )}
                    />
                  ))}
                </div>
                <p className="mt-4 text-center font-display text-2xl font-bold text-gold text-glow-gold">
                  {formatRupiah(PRICE)}
                </p>
              </ChamferBox>

              <ChamferBox gradient="from-cyber/60 via-royal/60 to-magenta/70" glow innerClassName="flex h-full flex-col p-5 sm:p-7">
                <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-white text-glow-soft sm:text-xl">
                  Satu boneka, satu kota milikmu
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-mist">
                  {[
                    "Kode aktivasi tercetak di dalam kemasan boneka.",
                    "Dandani boneka dengan pakaian dan aksesori.",
                    "Temanmu bisa menemukan bonekamu lewat Find Your Boneka.",
                    "Boneka fisik dikirim ke alamat yang kamu isi di langkah berikutnya.",
                  ].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-cyber" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <button type="button" onClick={() => go(1)} className={cn(ctaCls, "w-full")}>
                    Beli sekarang · {formatRupiah(PRICE)}
                  </button>
                </div>
              </ChamferBox>
            </div>
          )}

          {step === 1 && (
            <ChamferBox gradient="from-cyber/60 via-royal/60 to-magenta/70" innerClassName="p-5 sm:p-8">
              <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-white text-glow-soft">
                Alamat pengiriman
              </h2>
              <p className="mb-6 mt-2 text-sm text-mist">
                Pastikan alamat benar agar boneka sampai dengan aman. Kode aktivasi tercetak di dalam kemasan boneka.
              </p>
              <ShippingForm
                value={shipping}
                errors={errors}
                onChange={(s) => setShipping(s)}
              />
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button type="button" onClick={() => go(0)} className={ghostCls}>Kembali</button>
                <button type="button" onClick={submitData} className={ctaCls}>Lanjut ke pembayaran</button>
              </div>
            </ChamferBox>
          )}

          {step === 2 && (
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <ChamferBox gradient="from-cyber/60 via-royal/60 to-magenta/70" innerClassName="p-5 sm:p-7">
                <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-white text-glow-soft">
                  Metode pembayaran
                </h2>
                <p className="mt-3 text-sm text-mist">Simulasi checkout. Belum ada pembayaran, pesanan tersimpan, atau email yang dikirim.</p>
                <div className="mt-5 space-y-3" role="radiogroup" aria-label="Metode pembayaran">
                  {PAYMENTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={p.id === payment}
                      onClick={() => setPayment(p.id)}
                      className={cn(
                        "clip-chamfer-sm flex w-full items-center justify-between border px-4 py-3 text-left transition-colors",
                        p.id === payment ? "border-gold bg-gold/10" : "border-white/10 hover:border-cyber/60",
                      )}
                    >
                      <span>
                        <span className="block font-display text-sm font-semibold text-white">{p.name}</span>
                        <span className="text-xs text-mist">{p.note}</span>
                      </span>
                      <span className={cn("h-4 w-4 rounded-full border-2", p.id === payment ? "border-gold bg-gold" : "border-ash")} />
                    </button>
                  ))}
                </div>
              </ChamferBox>

              <ChamferBox gradient="from-royal/70 to-cyber/60" innerClassName="p-5 sm:p-7">
                <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-white">Ringkasan</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><dt className="text-mist">{edition.name}</dt><dd className="text-white">{formatRupiah(PRICE)}</dd></div>
                  <div className="flex justify-between"><dt className="text-mist">Ongkir</dt><dd className="text-white">Gratis</dd></div>
                  <div className="flex justify-between border-t border-white/10 pt-2 font-semibold"><dt className="text-white">Total</dt><dd className="text-gold">{formatRupiah(PRICE)}</dd></div>
                </dl>
                <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-mist">
                  <p className="font-semibold text-white">{shipping.nama} · {shipping.telepon}</p>
                  <p>{shipping.alamat}, {shipping.kecamatan}, {shipping.kota}, {shipping.provinsi} {shipping.kodePos}</p>
                  <p className="mt-1">Kode aktivasi ada di dalam kemasan boneka.</p>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <button type="button" onClick={() => go(3)} className={ctaCls}>Simulasikan pembayaran {formatRupiah(PRICE)}</button>
                  <button type="button" onClick={() => go(1)} className={ghostCls}>Ubah alamat</button>
                </div>
              </ChamferBox>
            </div>
          )}

          {step === 3 && (
            <ChamferBox gradient="from-gold/70 to-magenta/70" glow innerClassName="p-8 text-center sm:p-12">
              <p className="font-display text-xs tracking-[0.3em] text-cyber">{"// Simulasi selesai"}</p>
              <h2 className="mt-3 font-display text-2xl font-black uppercase tracking-[0.12em] text-white text-glow sm:text-3xl">
                Selamat datang di Wonlandia!
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm text-mist">
                Pada pembelian nyata, kode aktivasi tercetak di dalam kemasan boneka.
                Email hanya untuk konfirmasi pembayaran/transfer. Simulasi ini tidak membuat pesanan atau mengirim email.
              </p>
              <Link href="/" className={cn(ctaCls, "mt-8 inline-block")}>Kembali ke beranda</Link>
            </ChamferBox>
          )}
        </div>
      </div>
      <Skyline />
    </section>
  );
}
