/** Contenu factuel de la vitrine EZOA-TO (pas de chiffres de traction inventés). */
export const CONTACT_EMAIL = "infoezoato@gmail.com";

export interface TogoTechMember {
  name: string;
  logo: string;
  /** Pourcentage de la hauteur de référence — compense les logos très larges */
  scale?: number;
}

/**
 * Membres listés sur togotech.tg (pages « Membres fondateurs » et « Membres actifs »),
 * relevés le 4 décembre 2026. Logos officiels copiés depuis sng.togotech.tg.
 */
export const TOGOTECH_MEMBERS: readonly TogoTechMember[] = [
  { name: "SEMOA", logo: "/images/togotech/semoa.webp" },
  { name: "Edolé Africa", logo: "/images/togotech/edole-africa.webp" },
  { name: "GOZEM", logo: "/images/togotech/gozem.webp" },
  { name: "Kondjigbalẽ", logo: "/images/togotech/kondjigbale.webp" },
  { name: "Solimi", logo: "/images/togotech/solimi.webp" },
  { name: "Anaxar", logo: "/images/togotech/anaxar.webp" },
  { name: "Dansam Lorry", logo: "/images/togotech/dansam-lorry.webp" },
  { name: "Kaba Delivery", logo: "/images/togotech/kaba-delivery.webp" },
  { name: "Klumer", logo: "/images/togotech/klumer.webp" },
  { name: "Maono", logo: "/images/togotech/maono.webp" },
  { name: "Miapay", logo: "/images/togotech/miapay.webp" },
  { name: "Suisco", logo: "/images/togotech/suisco.webp" },
  { name: "Trankyl", logo: "/images/togotech/trankyl.webp" },
  { name: "ANTAMIX", logo: "/images/togotech/antamix.webp" },
  { name: "E-Business Afrique", logo: "/images/togotech/e-business-afrique.webp" },
  { name: "Umbaji", logo: "/images/togotech/umbaji.webp" },
] as const;

export const FAQ_ITEMS: readonly { q: string; a: string }[] = [
  {
    q: "Quels examens et quelles épreuves trouve-t-on sur EZOA-TO ?",
    a: "L'archive couvre le CEPD, le BEPC, le BAC, les devoirs et compositions, les examens universitaires et des concours comme l'ENAM. Elle s'enrichit grâce aux contributions : certains sujets peuvent encore manquer, et tu peux en proposer.",
  },
  {
    q: "Comment les épreuves sont-elles validées ?",
    a: "Chaque épreuve soumise passe par une détection automatique des doublons, puis par la vérification d'un gestionnaire humain avant d'être publiée. Rien n'apparaît dans l'archive sans cette validation.",
  },
  {
    q: "Puis-je réviser sans connexion ?",
    a: "Oui, avec l'application mobile : les épreuves que tu as téléchargées restent consultables hors ligne, sans réseau. Il suffit de les enregistrer une première fois, même avec une connexion 3G faible. Sur le site, les pages déjà consultées restent aussi accessibles grâce au cache du navigateur.",
  },
  {
    q: "Comment fonctionne le tuteur IA ?",
    a: "Ezoato AI s'appuie sur l'épreuve que tu as confirmée. Il te pose des questions et t'explique la méthode étape par étape, sans donner la réponse finale. Ce n'est pas la correction officielle : vérifie toujours avec ton enseignant. Il est réservé à l'abonnement Pro.",
  },
  {
    q: "Combien ça coûte ?",
    a: "L'accès gratuit te permet de consulter ou télécharger 50 devoirs, compositions et épreuves universitaires. L'abonnement Pro coûte 1 000 FCFA pour 6 mois, payable par Flooz ou T-Money : il débloque les examens officiels, les concours, les corrigés et le tuteur IA.",
  },
  {
    q: "Comment contribuer une épreuve ?",
    a: "Crée un compte, envoie des photos (converties en PDF) ou un PDF depuis la page « Soumettre », puis renseigne la classe, la matière, l'année et le type d'épreuve. Après validation humaine, ta contribution est publiée et donne droit à une récompense sur ton portefeuille.",
  },
  {
    q: "Sur quels appareils puis-je utiliser EZOA-TO ?",
    a: "Sur le site web, depuis un ordinateur ou un téléphone (tu peux l'ajouter à l'écran d'accueil depuis ton navigateur), et avec l'application mobile qui ajoute la lecture hors ligne. Le tout est pensé pour un smartphone et des connexions lentes.",
  },
  {
    q: "L'IA remplace-t-elle mon professeur ?",
    a: "Non. Le tuteur est un outil pour t'exercer par toi-même. Il ne note pas ta copie et ne remplace ni l'enseignant ni la correction officielle.",
  },
];
