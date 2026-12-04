import {
  BookOpen,
  Check,
  CircleCheck,
  Download,
  FileText,
  Search,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Maquettes de l'interface EZOA-TO (contenu illustratif).
 * Couleurs en dur : l'écran du téléphone reste clair, quel que soit le thème du site.
 */

function StatusBar({ offline = false }: { offline?: boolean }) {
  return (
    <div className="flex items-center justify-between px-4 pt-2.5 text-[10px] font-semibold text-slate-500">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        {offline && <WifiOff className="size-3" aria-hidden />}
        {offline ? "Hors ligne" : "3G"}
      </span>
    </div>
  );
}

function AppBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 px-4 pb-2 pt-3">
      <BookOpen className="size-4 text-[#006A4E]" aria-hidden />
      <span className="font-display text-sm font-bold">{title}</span>
    </div>
  );
}

const rise = (i: number) => ({ animationDelay: `${i * 90}ms` });

const RESULTS = [
  { t: "Mathématiques", m: "BEPC · 2024" },
  { t: "Sciences physiques", m: "BEPC · 2023" },
  { t: "Français", m: "BEPC · 2023" },
  { t: "Histoire-Géographie", m: "BEPC · 2022" },
  { t: "Anglais", m: "BEPC · 2022" },
] as const;

export function ScreenSearch() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <AppBar title="Archives" />
      <div className="px-4">
        <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-[11px] text-slate-700">
          <Search className="size-3.5 text-slate-400" aria-hidden />
          BEPC mathématiques
        </div>
        <div className="mt-2.5 flex gap-1.5 text-[10px] font-semibold">
          {["CEPD", "BEPC", "BAC", "Concours"].map((c) => (
            <span
              key={c}
              className={cn(
                "rounded-full px-2.5 py-1",
                c === "BEPC" ? "bg-[#006A4E] text-white" : "bg-slate-100 text-slate-600",
              )}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-3 space-y-2 px-4">
        {RESULTS.map((r, i) => (
          <li
            key={r.t}
            style={rise(i)}
            className="vitrine-rise flex items-center gap-3 rounded-xl border border-slate-200 p-2.5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f3ef] text-[#006A4E]">
              <FileText className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-bold">{r.t}</span>
              <span className="block text-[10px] text-slate-500">{r.m}</span>
            </span>
            <span className="flex items-center gap-0.5 text-[9px] font-semibold text-[#006A4E]">
              <CircleCheck className="size-3" aria-hidden /> Validée
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ScreenOffline() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar offline />
      <AppBar title="Ma bibliothèque" />
      <div className="mx-4 rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-medium text-slate-600">
        Pas de réseau : tes épreuves téléchargées restent disponibles.
      </div>
      <ul className="mt-3 space-y-2 px-4">
        {RESULTS.slice(0, 2).map((r, i) => (
          <li
            key={r.t}
            style={rise(i)}
            className="vitrine-rise flex items-center gap-3 rounded-xl border border-slate-200 p-2.5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f3ef] text-[#006A4E]">
              <Download className="size-4" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-bold">{r.t}</span>
              <span className="block text-[10px] text-slate-500">{r.m}</span>
            </span>
            <span className="text-[9px] font-semibold text-[#006A4E]">Hors ligne</span>
          </li>
        ))}
      </ul>
      <div style={rise(2)} className="vitrine-rise mx-4 mt-3 flex-1 rounded-xl border border-slate-200 p-3">
        <div className="text-[10px] font-bold">Mathématiques · BEPC 2024</div>
        <div className="mt-2.5 space-y-1.5" aria-hidden>
          {[92, 100, 84, 96, 70, 88].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-slate-200" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScreenTutor() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <AppBar title="Ezoato AI" />
      <div className="mx-4 flex items-center gap-1.5 rounded-lg bg-[#e8f3ef] px-2.5 py-1.5 text-[10px] font-semibold text-[#006A4E]">
        <Check className="size-3" aria-hidden /> Épreuve confirmée : BAC · Mathématiques
      </div>
      <div className="mt-3 flex flex-1 flex-col gap-2 px-4 text-[11px] leading-snug">
        <p style={rise(0)} className="vitrine-rise ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[#006A4E] px-3 py-2 text-white">
          Je bloque sur l'exercice 2.
        </p>
        <p style={rise(1)} className="vitrine-rise max-w-[85%] rounded-2xl rounded-bl-md bg-slate-100 px-3 py-2">
          Pas de souci. Qu'est-ce que tu sais déjà sur les suites arithmétiques ?
        </p>
        <p style={rise(2)} className="vitrine-rise ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[#006A4E] px-3 py-2 text-white">
          La raison, c'est la différence entre deux termes ?
        </p>
        <p style={rise(3)} className="vitrine-rise max-w-[85%] rounded-2xl rounded-bl-md bg-slate-100 px-3 py-2">
          Exactement. Calcule-la avec les deux premiers termes de l'énoncé.
        </p>
      </div>
      <p className="px-4 pb-4 text-center text-[9px] text-slate-500">
        Le tuteur te guide, il ne donne pas la réponse.
      </p>
    </div>
  );
}

const STEPS = [
  { t: "Photos envoyées", d: "3 pages", done: true },
  { t: "Détection des doublons", d: "Aucun doublon trouvé", done: true },
  { t: "Vérification humaine", d: "Un gestionnaire relit l'épreuve", done: false },
  { t: "Publication dans l'archive", d: "Après validation", done: false },
] as const;

export function ScreenContribute() {
  return (
    <div className="flex h-full flex-col">
      <StatusBar />
      <AppBar title="Soumettre" />
      <ol className="mt-1 space-y-2 px-4">
        {STEPS.map((s, i) => (
          <li
            key={s.t}
            style={rise(i)}
            className="vitrine-rise flex items-start gap-3 rounded-xl border border-slate-200 p-2.5"
          >
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-white",
                s.done ? "bg-[#006A4E]" : i === 2 ? "bg-[#D21034]" : "bg-slate-300",
              )}
            >
              {s.done ? <Check className="size-3" aria-hidden /> : <span className="text-[9px] font-bold">{i + 1}</span>}
            </span>
            <span>
              <span className="block text-[11px] font-bold">{s.t}</span>
              <span className="block text-[10px] text-slate-500">{s.d}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mx-4 mt-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-600">
        <ShieldCheck className="size-3.5 text-[#006A4E]" aria-hidden />
        Rien n'est publié sans validation humaine.
      </div>
    </div>
  );
}
