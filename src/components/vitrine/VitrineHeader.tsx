import { useEffect, useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { EzoaLogo } from "@/components/branding/EzoaLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/lib/auth";

const ANCHORS = [
  { href: "#comment-ca-marche", label: "Comment ça marche" },
  { href: "#profils", label: "Pour qui" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
] as const;

const LINK =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function VitrineHeader() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const espaceHref = user && (user.role === "admin" || user.role === "gestionnaire") ? "/admin" : "/account";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="flex h-[3px]" aria-hidden>
        <span className="flex-1 bg-tg-green" />
        <span className="flex-1 bg-tg-yellow" />
        <span className="flex-1 bg-tg-red" />
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="EZOA-TO, accueil" className="shrink-0">
          <EzoaLogo className="h-9 dark:[filter:brightness(0)_invert(1)]" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections de la page">
          {ANCHORS.map((a) => (
            <a key={a.href} href={a.href} className={LINK}>
              {a.label}
            </a>
          ))}
          <Link to="/docs" className={LINK}>
            Archives
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          {user ? (
            <a
              href={espaceHref}
              className="inline-flex h-10 items-center rounded-full bg-[#006A4E] px-5 text-sm font-semibold text-white hover:bg-[#005a42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Mon espace
            </a>
          ) : (
            <Link
              to="/auth/login"
              className="inline-flex h-10 items-center rounded-full bg-[#006A4E] px-5 text-sm font-semibold text-white hover:bg-[#005a42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Connexion
            </Link>
          )}
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id={panelId} className="border-t border-border bg-background lg:hidden" aria-label="Menu mobile">
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {ANCHORS.map((a) => (
              <li key={a.href}>
                <a href={a.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-base font-medium">
                  {a.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/docs" onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-base font-medium">
                Archives
              </Link>
            </li>
            <li>
              <Link to="/submit" onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 text-base font-medium">
                Soumettre une épreuve
              </Link>
            </li>
            <li className="pt-1">
              <ThemeToggle size="sm" className="sm:hidden" />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
