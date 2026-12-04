import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { PhoneMock } from "./PhoneMock";
import { ScreenContribute, ScreenOffline, ScreenSearch, ScreenTutor } from "./AppScreens";

const STEP_MS = 6000;

const STEPS = [
  {
    title: "Trouve ton épreuve",
    text: "Filtre par examen, classe, matière ou année dans l'archive nationale, du CEPD au BAC, des devoirs aux concours.",
    label: "Écran Archives : recherche et filtres par examen, résultats validés.",
    Screen: ScreenSearch,
  },
  {
    title: "Révise, même hors ligne",
    text: "Télécharge tes épreuves une fois dans l'application mobile : elles restent lisibles sans réseau, idéal avec une 3G faible.",
    label: "Écran Ma bibliothèque en mode hors ligne : épreuves téléchargées disponibles.",
    Screen: ScreenOffline,
  },
  {
    title: "Demande au tuteur IA",
    text: "Bloqué sur un exercice ? Le tuteur s'appuie sur ton épreuve et te guide étape par étape, sans te donner la réponse.",
    label: "Écran Ezoato AI : conversation guidée sur un exercice, sans réponse finale.",
    Screen: ScreenTutor,
  },
  {
    title: "Contribue, validé par un humain",
    text: "Envoie une épreuve : doublons détectés, relecture par un gestionnaire, puis publication dans l'archive.",
    label: "Écran Soumettre : suivi de la validation d'une épreuve contribuée.",
    Screen: ScreenContribute,
  },
] as const;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const reduced = usePrefersReducedMotion();
  const playing = !reduced && !hovering && !manualPause;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, playing]);

  const { Screen, label } = STEPS[active];

  return (
    <section id="comment-ca-marche" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Comment ça marche</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            De la recherche d'une épreuve à la contribution, en quatre étapes.
          </p>
        </div>

        <div
          className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <div>
            <ol className="space-y-3">
              {STEPS.map((s, i) => {
                const isActive = i === active;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        isActive
                          ? "border-border bg-card"
                          : "border-transparent hover:bg-card/60",
                      )}
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                            isActive ? "bg-[#006A4E] text-white" : "bg-muted text-muted-foreground",
                          )}
                        >
                          {i + 1}
                        </span>
                        <span>
                          <span className="block font-display text-lg font-semibold">{s.title}</span>
                          <span
                            className={cn(
                              "mt-1 block text-[0.95rem] leading-relaxed text-muted-foreground",
                              !isActive && "hidden sm:block",
                            )}
                          >
                            {s.text}
                          </span>
                        </span>
                      </span>
                      {isActive && playing && (
                        <span
                          key={`${active}-bar`}
                          aria-hidden
                          className="vitrine-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#006A4E]"
                          style={{ animationDuration: `${STEP_MS}ms` }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <button
              type="button"
              onClick={() => setManualPause((p) => !p)}
              disabled={reduced}
              aria-pressed={manualPause || reduced}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              {manualPause || reduced ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              {reduced
                ? "Animation désactivée (préférence système)"
                : manualPause
                  ? "Relancer l'animation"
                  : "Mettre l'animation en pause"}
            </button>
          </div>

          <div className="flex flex-col items-center">
            <PhoneMock label={label}>
              <div key={active} className="vitrine-fade h-full">
                <Screen />
              </div>
            </PhoneMock>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Aperçu de l'interface, contenu illustratif.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
