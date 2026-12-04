import { Link } from "@tanstack/react-router";
import { EzoaLogo } from "@/components/branding/EzoaLogo";
import { EZOA_BRAND } from "@/lib/branding";
import { CONTACT_EMAIL } from "@/lib/vitrine-data";

const COL = "space-y-2.5 text-sm text-muted-foreground";
const A = "hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm";

export function VitrineFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <EzoaLogo className="h-9 dark:[filter:brightness(0)_invert(1)]" />
          <p className="mt-4 font-display text-sm font-semibold text-primary">{EZOA_BRAND.slogan}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            L'archive nationale des épreuves d'examens du Togo.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Produit</h2>
          <ul className={COL}>
            <li><Link to="/docs" className={A}>Archives</Link></li>
            <li><Link to="/reviser" className={A}>Réviser avec l'IA</Link></li>
            <li><Link to="/submit" className={A}>Soumettre une épreuve</Link></li>
            <li><a href="#tarifs" className={A}>Tarifs</a></li>
            <li><a href="#faq" className={A}>FAQ</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Projet</h2>
          <ul className={COL}>
            <li><Link to="/about" className={A}>À propos</Link></li>
            <li><Link to="/partenariat" className={A}>Partenariat</Link></li>
            <li><Link to="/contact" search={{ sujet: undefined }} className={A}>Contact</Link></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className={A}>{CONTACT_EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Légal</h2>
          <ul className={COL}>
            <li><Link to="/cgu" className={A}>Conditions d'utilisation</Link></li>
            <li><Link to="/confidentialite" className={A}>Confidentialité</Link></li>
            <li><Link to="/mentions-legales" className={A}>Mentions légales</Link></li>
            <li><Link to="/conditions-de-vente" className={A}>Conditions de vente</Link></li>
            <li><Link to="/cookies" className={A}>Cookies</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} EZOA-TO. Fait au Togo.
        </p>
      </div>
    </footer>
  );
}
