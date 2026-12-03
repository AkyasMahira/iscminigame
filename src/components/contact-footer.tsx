import { ChamferBox } from "@/components/chamfer-box";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const CONTACTS = [
  { label: "CS 1", number: "+62 812-3456-7890", href: "https://wa.me/6281234567890" },
  { label: "CS 2", number: "+62 812-3456-7891", href: "https://wa.me/6281234567891" },
];

const PARTNERS = [
  "NEXA",
  "VOLT",
  "AURA",
  "PIXL",
  "NOVA",
  "SYNK",
  "ORBIT",
  "FLUX",
  "GRID",
  "HYPR",
  "ZENO",
  "LUMA",
  "ECHO",
  "KAIJU",
  "RONIN",
  "VEGA",
];

const ACCENTS = [
  "text-cyber",
  "text-magenta",
  "text-gold",
  "text-royal",
];

export function ContactFooter() {
  return (
    <footer id="buy" className="relative mt-10">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Customer service */}
        <ChamferBox
          gradient="from-cyber/70 via-royal/50 to-magenta/70"
          glow
          innerClassName="p-6 sm:p-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.32em] text-cyber">
              {"// Layanan Pelanggan"}
            </p>
            <h2 className="mt-2 font-display text-xl font-extrabold uppercase tracking-[0.08em] text-white sm:text-2xl">
              Butuh bantuan? Hubungi CS
            </h2>

            <div className="mt-6 space-y-3 text-left">
              {CONTACTS.map((cs) => (
                <div key={cs.label} className="flex items-center gap-3">
                  <span className="w-12 shrink-0 font-display text-xs font-bold uppercase tracking-[0.12em] text-mist">
                    {cs.label}
                  </span>
                  <div className="flex-1 border border-white/10 bg-well px-4 py-2.5 text-sm text-white clip-chamfer-sm">
                    {cs.number}
                  </div>
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hubungi ${cs.label} via WhatsApp`}
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-gradient-to-br from-blaze to-tangerine text-white transition-shadow hover:shadow-[0_0_22px_rgba(255,107,107,0.65)] clip-chamfer-sm"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </ChamferBox>

        {/* Support by */}
        <div className="mt-16 text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-mist">
            Support By
          </p>
          <div className="mx-auto mt-3 h-px w-20 bg-gradient-to-r from-transparent via-magenta to-transparent" />

          <div className="mt-8 grid grid-cols-4 gap-3 sm:grid-cols-8 sm:gap-4">
            {PARTNERS.map((name, i) => (
              <div
                key={name}
                className="clip-hex bg-gradient-to-b from-cyber/35 to-magenta/30 p-px transition-transform hover:scale-105"
              >
                <div className="clip-hex flex aspect-square items-center justify-center bg-panel">
                  <span
                    className={cn(
                      "font-display text-[10px] font-bold uppercase tracking-[0.08em] sm:text-[11px]",
                      ACCENTS[i % ACCENTS.length],
                    )}
                  >
                    {name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/5 py-8 text-center">
          <p className="text-xs text-ash">
            © 2025 WONLANDIA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
