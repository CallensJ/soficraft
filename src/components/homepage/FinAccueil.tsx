import Image from "next/image";
import Link from "next/link";

// ============================================================
// ACCUEIL 6 : LA FIN
// Retour dans la forêt. Chaque réponse ouvre la page Commande
// avec le thème correspondant déjà coché.
// ============================================================

const REPONSES = [
  { texte: "Une forêt", theme: "elfique" },
  { texte: "Une créature", theme: "dragon" },
  { texte: "Un rêve", theme: "feerique" },
  { texte: "Je ne sais pas encore", theme: "autre" },
];

export default function FinAccueil() {
  return (
    <section className="fin-accueil" aria-labelledby="fin-accueil-titre">
      <Image
        src="/images/cta_background.jpg"
        alt=""
        fill
        quality={75}
        sizes="100vw"
        className="fin-accueil__image"
      />
      <div className="fin-accueil__contenu">
        <h2 id="fin-accueil-titre" className="fin-accueil__titre">
          Et toi, par quoi commencerait ton histoire ?
        </h2>
        <ul className="fin-accueil__reponses">
          {REPONSES.map(({ texte, theme }) => (
            <li key={theme}>
              <Link href={`/commande?theme=${theme}#commande-form`}>
                {texte}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
