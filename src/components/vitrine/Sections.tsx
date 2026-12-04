import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Archive,
  Check,
  GraduationCap,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
  BookOpenCheck,
  School,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/lib/vitrine-data";
import { PhoneMock } from "./PhoneMock";
import { ScreenSearch } from "./AppScreens";
import { TogoTechMarquee } from "./TogoTechMarquee";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const BTN_RED = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-destructive px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#b50e2c] ${FOCUS}`;
const BTN_OUTLINE = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-foreground/25 px-7 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted ${FOCUS}`;

export function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28 lg:pt-24">
        <div>
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            Archive. Révise. <span className="text-destructive">Excelle.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            EZOA-TO rassemble les épreuves d'examens et de devoirs du Togo dans une archive nationale,
            validée par des humains et utilisable même avec une connexion faible.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/docs" className={BTN_RED}>
              Explorer les archives <ArrowRight className="size-5" aria-hidden />
            </Link>
            <a href="#comment-ca-marche" className={BTN_OUTLINE}>
              Voir comment ça marche
            </a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            CEPD · BEPC · BAC · Devoirs · Examens universitaires · Concours
          </p>
        </div>
        <div className="rounded-[2rem] bg-[#e8f3ef] px-6 py-12 dark:bg-card sm:px-10">
          <PhoneMock label="Aperçu de l'application EZOA-TO : l'écran Archives avec recherche et épreuves validées.">
            <ScreenSearch />
          </PhoneMock>
        </div>
      </div>
    </section>
  );
}

const PROFILES = [
  {
    icon: GraduationCap,
    title: "Élèves",
    lead: "Prépare tes examens avec de vrais sujets.",
    points: [
      "Trouve une épreuve par examen, classe, matière et année",
      "Révise hors ligne avec l'application mobile",
      "Demande au tuteur IA de te guider, sans te donner la réponse",
    ],
  },
  {
    icon: Users,
    title: "Parents",
    lead: "Des sujets fiables, au même endroit.",
    points: [
      "Fini les photos floues et les PDF sans année dans les groupes WhatsApp",
      "Chaque épreuve est relue par une personne avant publication",
      "Un abonnement Pro à 1 000 FCFA pour 6 mois, par Mobile Money",
    ],
  },
  {
    icon: School,
    title: "Professeurs",
    lead: "Prépare tes cours avec les annales.",
    points: [
      "Retrouve les devoirs et compositions par classe et matière",
      "Partage les épreuves de ton établissement avec tout le pays",
      "Reçois une récompense pour chaque contribution validée",
    ],
  },
] as const;

export function Profiles() {
  return (
    <section id="profils" className="scroll-mt-20 border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Pensé pour ceux qui accompagnent la réussite d'un élève
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROFILES.map(({ icon: Icon, title, lead, points }) => (
            <article key={title} className="rounded-3xl border border-border bg-card p-7">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#e8f3ef] text-[#006A4E]">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-1.5 text-muted-foreground">{lead}</p>
              <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed">
                {points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-[#006A4E]" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: Archive,
    title: "Une archive nationale",
    text: "CEPD, BEPC, BAC, devoirs, examens universitaires et concours comme l'ENAM, réunis et filtrables au même endroit.",
  },
  {
    icon: ShieldCheck,
    title: "Validée par des humains",
    text: "Chaque épreuve est relue par un gestionnaire, avec détection des doublons, avant d'être publiée.",
  },
  {
    icon: WifiOff,
    title: "Pensée pour la 3G faible",
    text: "Télécharge une fois, révise ensuite sans réseau avec l'application mobile.",
  },
  {
    icon: Sparkles,
    title: "Un tuteur IA qui explique",
    text: "Ezoato AI s'appuie sur ton épreuve et t'explique la méthode, sans jamais donner la réponse.",
  },
] as const;

export function Features() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Ce qui fait la différence
        </h2>
        <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#006A4E] text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Recognition() {
  return (
    <section id="reconnaissance" className="scroll-mt-20 border-t border-border bg-background">
      <div className="bg-[#006A4E] text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/80">Reconnaissance</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Lauréat du Pitch Battle TogoTech 2026
          </h2>
          <p className="mt-5 text-lg text-white/90">24 octobre 2026 · Djanta Tech Hub, Lomé</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="flex h-14 items-center rounded-xl bg-white px-4">
              <img
                src="/images/togotech/togotech.png"
                alt="TogoTech"
                width={90}
                height={51}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto"
              />
            </span>
            <p className="text-base text-white/90">EZOA-TO est accompagné par TogoTech, le réseau des start-ups innovantes du Togo.</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24">
        <h3 className="font-display text-xl font-semibold sm:text-2xl">Les start-ups membres de TogoTech</h3>
      </div>
      <div className="-mt-8 pb-20 sm:pb-24">
        <TogoTechMarquee />
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="tarifs" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Tarifs simples, en FCFA</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Commence gratuitement. Passe en Pro quand tu en as besoin.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border border-border bg-card p-8">
            <h3 className="font-display text-xl font-semibold">Gratuit</h3>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold tracking-tight">0</span>
              <span className="text-lg text-muted-foreground">FCFA</span>
            </p>
            <ul className="mt-7 space-y-3.5 leading-relaxed">
              {[
                "Recherche et filtres dans toute l'archive",
                "50 consultations ou téléchargements de devoirs, compositions et épreuves universitaires",
                "Soumission d'épreuves et récompense pour les contributions validées",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-[#006A4E]" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link to="/auth/register" className={`${BTN_OUTLINE} mt-9 w-full`}>
              Créer un compte gratuit
            </Link>
          </article>

          <article className="flex flex-col rounded-3xl bg-[#006A4E] p-8 text-white">
            <h3 className="font-display text-xl font-semibold">Pro</h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-5xl font-bold tracking-tight">1 000</span>
              <span className="text-lg text-white/85">FCFA pour 6 mois</span>
            </p>
            <ul className="mt-7 space-y-3.5 leading-relaxed">
              {[
                "Examens officiels (CEPD, BEPC, BAC) et concours dès la première épreuve",
                "Corrigés types",
                "Tuteur IA Ezoato AI, qui guide sans donner la réponse",
                "Plus de limite de 50 épreuves",
                "Paiement par Flooz ou T-Money",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/account/abonnement"
              className={`mt-9 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-7 py-3 text-base font-semibold text-[#006A4E] transition-colors hover:bg-[#e8f3ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
            >
              Passer en Pro
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border bg-background">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Questions fréquentes</h2>
        <Accordion type="single" collapsible className="mt-10 border-t border-border">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={item.q} value={`q${i}`} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline sm:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <BookOpenCheck className="mx-auto size-8 text-[#006A4E]" aria-hidden />
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Une question, un partenariat, une épreuve à partager ?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Écris à l'équipe EZOA-TO, nous te répondons avec plaisir.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={`mailto:${CONTACT_EMAIL}`} className={BTN_RED}>
            <Mail className="size-5" aria-hidden /> Écrire à l'équipe
          </a>
          <Link to="/contact" search={{ sujet: undefined }} className={BTN_OUTLINE}>
            Page contact
          </Link>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{CONTACT_EMAIL}</p>
      </div>
    </section>
  );
}
