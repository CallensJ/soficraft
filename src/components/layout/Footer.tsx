import Link from "next/link";

// ============================================================
// PIED DE PAGE
// ============================================================

const LIENS = [
  { label: "Accueil", href: "/" },
  { label: "Qui suis-je", href: "/a-propos" },
  { label: "Mes créations", href: "/galerie" },
  { label: "Commande", href: "/commande" },
  { label: "Contact", href: "/contact" },
];

const RESEAUX = [
  { label: "Instagram", href: "https://www.instagram.com/soficraft" },
  { label: "Pinterest", href: "https://www.pinterest.com/soficraft" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__contenu">
        <div>
          <p className="footer__nom">Soficraft</p>
          <p className="footer__phrase">Des bijoux faits à la main, à partir de ton histoire.</p>
        </div>

        <nav aria-label="Pied de page">
          <ul className="footer__liste">
            {LIENS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="footer__lien">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer__liste" aria-label="Réseaux sociaux">
          {RESEAUX.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__lien"
                aria-label={`${label} (nouvel onglet)`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="footer__mention">© 2026 Soficraft. Tous droits réservés.</p>
    </footer>
  );
}
