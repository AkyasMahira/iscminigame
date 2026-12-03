import { Boyo, Suro } from "@/components/mascots";
import { cn } from "@/lib/utils";

export type Edition = {
  id: string;
  name: string;
  face: string;
  side: string;
};

export const EDITIONS: Edition[] = [
  {
    id: "neon",
    name: "Edisi Neon",
    face: "from-[#7c6bff] to-[#c78bff]",
    side: "from-cyber/80 to-royal",
  },
  {
    id: "sunset",
    name: "Edisi Sunset",
    face: "from-tangerine to-magenta",
    side: "from-gold to-tangerine",
  },
];

export function BonekaBox({
  edition,
  paused,
}: {
  edition: Edition;
  paused: boolean;
}) {
  return (
    <div className="flex h-64 items-center justify-center [perspective:900px] sm:h-72">
      <div className={cn("box-spin relative h-56 w-44 sm:h-64 sm:w-48", paused && "is-paused")}>
        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center bg-gradient-to-b p-3 shadow-[0_0_30px_rgba(157,78,221,0.45)]",
            edition.face,
          )}
        >
          <span className="rounded-sm bg-white px-2 py-0.5 font-display text-xs font-black tracking-[0.12em] text-royal">
            WONLANDIA
          </span>
          <div className="relative mt-2 flex w-full flex-1 items-end justify-center overflow-hidden rounded-md bg-night/70">
            <Suro className="-mr-3 h-28 w-auto sm:h-32" />
            <Boyo className="h-28 w-auto sm:h-32" />
          </div>
          <span className="mt-2 font-display text-[10px] font-bold tracking-[0.3em] text-night">
            BONEKA
          </span>
        </div>
        <div
          className={cn(
            "absolute right-0 top-2 flex h-[calc(100%-1rem)] w-5 origin-left translate-x-full items-center justify-center bg-gradient-to-b [transform:rotateY(70deg)]",
            edition.side,
          )}
        >
          <span className="rotate-90 whitespace-nowrap font-display text-[9px] font-bold tracking-[0.3em] text-night">
            WONLANDIA
          </span>
        </div>
      </div>
    </div>
  );
}
