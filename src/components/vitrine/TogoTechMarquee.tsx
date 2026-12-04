import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { TOGOTECH_MEMBERS } from "@/lib/vitrine-data";

function Logos({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="vitrine-marquee-list flex shrink-0 items-center gap-4 pr-4"
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Start-ups membres de TogoTech"}
    >
      {TOGOTECH_MEMBERS.map((m) => (
        <li
          key={m.name}
          className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-border bg-white px-5"
        >
          <img
            src={m.logo}
            alt={hidden ? "" : m.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="vitrine-logo max-h-10 w-auto max-w-[8.5rem] object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

export function TogoTechMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div>
      <div className="vitrine-marquee overflow-hidden" data-paused={paused}>
        <div className="vitrine-marquee-track flex w-max">
          <Logos />
          <div className="vitrine-marquee-dup flex" aria-hidden>
            <Logos hidden />
          </div>
        </div>
      </div>
      <div className="vitrine-marquee-control mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? "Relancer le défilement" : "Mettre le défilement en pause"}
        </button>
      </div>
    </div>
  );
}
