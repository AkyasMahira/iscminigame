"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChamferBox } from "@/components/chamfer-box";
import { Skyline } from "@/components/hero";
import { Boyo, Suro } from "@/components/mascots";
import { CODE_RE, normalizeCode, scannedCode } from "@/lib/codes";
import { NFC_MESSAGES, useNfc } from "@/components/find/use-nfc";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";
type Values = { username: string; email: string; password: string; confirm: string; kode: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { username: "", email: "", password: "", confirm: "", kode: "" };

const inputCls =
  "clip-chamfer-sm w-full border border-white/10 bg-well px-3 py-3 text-sm text-white outline-none transition-colors placeholder:text-ash focus:border-cyber focus:shadow-[0_0_14px_rgba(0,240,255,0.25)] aria-[invalid=true]:border-blaze";

function validate(mode: Mode, v: Values): Errors {
  const e: Errors = {};
  if (!/^[a-zA-Z0-9_.]{3,30}$/.test(v.username.trim())) e.username = "Username 3–30 karakter: huruf, angka, titik, atau garis bawah.";
  if (mode === "login") {
    if (!v.password) e.password = "Password wajib diisi.";
    return e;
  }
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Email tidak valid.";
  if (v.password.length < 8) e.password = "Password minimal 8 karakter.";
  else if (!/[A-Za-z]/.test(v.password) || !/\d/.test(v.password))
    e.password = "Gunakan kombinasi huruf dan angka.";
  if (v.confirm !== v.password) e.confirm = "Konfirmasi password tidak sama.";
  if (!CODE_RE.test(v.kode)) e.kode = "Format kode: WONL-XXXX-XXXX.";
  return e;
}

function strength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}
const STRENGTH = [
  { label: "Terlalu lemah", cls: "bg-blaze" },
  { label: "Lemah", cls: "bg-blaze" },
  { label: "Cukup", cls: "bg-tangerine" },
  { label: "Kuat", cls: "bg-cyber" },
  { label: "Sangat kuat", cls: "bg-cyber" },
];

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1 text-xs text-blaze">{error}</p>
      ) : (
        hint && <p className="mt-1 text-xs text-ash">{hint}</p>
      )}
    </div>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const isReg = mode === "register";
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [codeStatus, setCodeStatus] = useState("");
  const nfc = useNfc((text) => {
    const kode = scannedCode(text);
    setV((value) => ({ ...value, kode }));
    setCodeStatus("");
  });

  const checkCode = async () => {
    setCodeStatus("Memeriksa kode…");
    try {
      const response = await fetch(`/api/activation/${encodeURIComponent(v.kode)}`, { cache: "no-store" });
      const data = await response.json();
      setCodeStatus(response.ok ? "Kode tersedia. Kode akan diklaim saat akun dibuat." : data.error);
    } catch { setCodeStatus("Tidak dapat memeriksa kode. Coba lagi."); }
  };

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV({ ...v, [k]: k === "kode" ? normalizeCode(e.target.value) : e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(mode, v);
    setErrors(err);
    if (Object.keys(err).length !== 0 || busy) return;
    setBusy(true);
    setMessage("");
    try {
      if (isReg) {
        const response = await fetch("/api/register", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: v.username, email: v.email, password: v.password, kode: v.kode }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Pendaftaran gagal.");
        setDone(true);
      } else {
        const result = await authClient.signIn.username({ username: v.username.trim(), password: v.password });
        if (result.error) throw new Error("Username/password salah atau terlalu banyak percobaan.");
        router.replace("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Layanan tidak tersedia.");
    } finally { setBusy(false); }
  };

  const s = strength(v.password);
  const props = (k: keyof Values, id: string) => ({
    id,
    value: v[k],
    onChange: set(k),
    className: inputCls,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${id}-err` : undefined,
  });

  return (
    <section className="relative flex-1 overflow-hidden px-4 pb-56 pt-28 sm:px-6 lg:px-8">
      <div className="starfield pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="hidden justify-center md:flex" aria-hidden="true">
          <div className="relative flex items-end drop-shadow-[0_0_30px_rgba(157,78,221,0.35)]">
            <Suro className="-mr-6 h-56 w-auto animate-float" />
            <Boyo className="h-56 w-auto animate-float-slow" />
          </div>
        </div>

        <ChamferBox gradient="from-cyber/70 via-royal/60 to-magenta/70" glow innerClassName="p-5 sm:p-8">
          {done ? (
            <div className="py-6 text-center">
              <p className="font-display text-xs tracking-[0.3em] text-cyber">{"// Berhasil"}</p>
              <h1 className="mt-3 font-display text-2xl font-black uppercase tracking-[0.1em] text-white text-glow">
                {isReg ? "Akun dibuat!" : "Selamat datang kembali!"}
              </h1>
              <p className="mx-auto mt-3 max-w-sm text-sm text-mist">
                {isReg
                  ? `Boneka ${v.kode} sudah ditautkan ke ${v.username}. Silakan login.`
                  : `Masuk sebagai ${v.username}.`}
              </p>
              <Link
                href="/login"
                className="clip-chamfer-sm mt-6 inline-block bg-gradient-to-r from-magenta to-tangerine px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-night"
              >
                Login
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-black uppercase tracking-[0.1em] text-white text-glow sm:text-3xl">
                  {isReg ? "Buat akun" : "Login"}
                </h1>
                <p className="mt-2 text-sm text-mist">
                  {isReg
                    ? "Buat akun dan tautkan bonekamu untuk mengelola kota dan asetmu."
                    : "Masuk untuk mengelola boneka, kota, dan asetmu."}
                </p>
              </div>

              <Field id="username" label="Username" error={errors.username}>
                <input {...props("username", "username")} autoComplete="username" maxLength={30} />
              </Field>
              {isReg && <Field id="email" label="Email (notifikasi)" error={errors.email}>
                <input {...props("email", "email")} type="email" autoComplete="email" inputMode="email" placeholder="kamu@email.com" />
              </Field>}

              <Field id="password" label="Password" error={errors.password}>
                <div className="relative">
                  <input
                    {...props("password", "password")}
                    type={show ? "text" : "password"}
                    autoComplete={isReg ? "new-password" : "current-password"}
                    placeholder={isReg ? "Min. 8 karakter" : "Password"}
                    className={cn(inputCls, "pr-16")}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((x) => !x)}
                    aria-pressed={show}
                    className="absolute inset-y-0 right-0 px-3 font-display text-[10px] font-semibold uppercase tracking-wider text-cyber"
                  >
                    {show ? "Sembunyi" : "Lihat"}
                  </button>
                </div>
                {isReg && v.password && (
                  <div className="mt-2" aria-live="polite">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((n) => (
                        <span key={n} className={cn("h-1 flex-1", n <= s ? STRENGTH[s].cls : "bg-white/10")} />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-mist">{STRENGTH[s].label}</p>
                  </div>
                )}
              </Field>

              {isReg && (
                <>
                  <Field id="confirm" label="Ulangi password" error={errors.confirm}>
                    <input {...props("confirm", "confirm")} type={show ? "text" : "password"} autoComplete="new-password" placeholder="Ketik ulang password" />
                  </Field>
                  <Field
                    id="kode"
                    label="Kode boneka"
                    error={errors.kode}
                    hint="Ada di dalam kemasan boneka. Belum punya? Beli dulu."
                  >
                    <input
                      {...props("kode", "kode")}
                      className={cn(inputCls, "font-mono tracking-[0.15em]")}
                      placeholder="WONL-XXXX-XXXX"
                      maxLength={14}
                      autoCapitalize="characters"
                      autoComplete="off"
                      spellCheck={false}
                    />
                  </Field>
                  <div className="flex gap-4 text-sm text-cyber">
                    <button type="button" onClick={checkCode}>Periksa kode</button>
                    <button type="button" onClick={nfc.state === "scanning" ? nfc.stop : nfc.start}>
                      {nfc.state === "scanning" ? "Batalkan NFC" : "Scan NFC"}
                    </button>
                  </div>
                  <p role="status" className="text-xs text-mist">
                    {codeStatus} {nfc.state !== "idle" && NFC_MESSAGES[nfc.state]}
                  </p>
                </>
              )}

              <button
                type="submit"
                disabled={busy}
                className="clip-chamfer-sm w-full bg-gradient-to-r from-magenta to-tangerine px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-night transition-all hover:shadow-[0_0_24px_rgba(255,42,133,0.55)]"
              >
                {busy ? "Memproses…" : isReg ? "Buat akun" : "Masuk"}
              </button>
              {message && <p role="alert" className="text-sm text-blaze">{message}</p>}

              <p className="text-center text-sm text-mist">
                {isReg ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
                <Link href={isReg ? "/login" : "/register"} className="text-cyber underline underline-offset-4">
                  {isReg ? "Login" : "Create account"}
                </Link>
                {isReg && (
                  <>
                    {" · "}
                    <Link href="/buy" className="text-cyber underline underline-offset-4">Beli boneka</Link>
                  </>
                )}
              </p>
            </form>
          )}
        </ChamferBox>
      </div>
      <Skyline />
    </section>
  );
}
