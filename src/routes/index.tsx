import { createFileRoute } from "@tanstack/react-router";
import { VitrinePage } from "@/components/marketing/VitrinePage";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/lib/vitrine-data";
import { SITE_URL, pageHead } from "@/lib/seo";

const TITLE = "EZOA-TO — L'archive nationale des épreuves d'examens du Togo";
const DESCRIPTION =
  "CEPD, BEPC, BAC, devoirs, examens universitaires et concours : l'archive des épreuves du Togo, validée par des humains, avec tuteur IA et lecture hors ligne. Pro à 1 000 FCFA.";

const JSON_LD: Array<Record<string, unknown>> = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "EZOA-TO",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-ezoa.png`,
    email: CONTACT_EMAIL,
    slogan: "Archive. Révise. Excelle.",
    description: "Archive nationale des épreuves d'examens et de devoirs du Togo.",
    areaServed: { "@type": "Country", name: "Togo" },
    award: "Lauréat du Pitch Battle TogoTech 2026",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "EZOA-TO",
    url: SITE_URL,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    inLanguage: "fr",
    description: DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: [
      {
        "@type": "Offer",
        name: "Gratuit",
        price: "0",
        priceCurrency: "XOF",
        description: "50 consultations ou téléchargements de devoirs, compositions et épreuves universitaires.",
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "1000",
        priceCurrency: "XOF",
        description:
          "Abonnement de 6 mois : examens officiels, concours, corrigés et tuteur IA. Paiement par Flooz ou T-Money.",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export const Route = createFileRoute("/")({
  head: () => pageHead({ path: "/", title: TITLE, description: DESCRIPTION, image: `${SITE_URL}/og-ezoato.png`, jsonLd: JSON_LD }),
  component: VitrinePage,
});
