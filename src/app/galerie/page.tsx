import type { Metadata } from "next";
import Link from "next/link";
import Ouverture from "../../components/common/Ouverture";
import GalerieBijoux from "../../components/gallery/GalerieBijoux";
import { collections } from "../../data/gallery-data";

export const metadata: Metadata = {
  title: "Dix bijoux faits main et leurs histoires",
  description:
    "Colliers, bracelets et bagues en argent et en or, inspirés des forêts anciennes, de la nuit et des éléments. Chaque bijou a son histoire.",
};

export default function MesCreationsPage() {
  return (
    <main className="gallery-page">
      <Ouverture
        titre="Dix bijoux, dix histoires"
        image="/images/Hero-background/Bracelet-hand.webp"
        imageAlt="Main ornée d'un bijou doré à pierres violettes, posée sur la mousse"
        format="pleine"
        cadrage="70% center"
      >
        <p>
          Chacun est parti d&apos;un souvenir, d&apos;une légende ou d&apos;une
          nuit sans sommeil. Prends le temps de les regarder, puis dis-moi à
          quoi ressemblerait le tien.
        </p>
        <nav className="ouverture__actions" aria-label="Les trois univers">
          {collections.map(({ id, name }) => (
            <a key={id} href={`#${id}`} className="lien-clair">
              {name}
            </a>
          ))}
        </nav>
      </Ouverture>

      <GalerieBijoux />

      <section className="avant-commande" aria-labelledby="galerie-fin-titre">
        <div className="avant-commande__contenu">
          <h2 id="galerie-fin-titre" className="avant-commande__titre">
            L&apos;un d&apos;eux te plaît&nbsp;?
          </h2>
          <div>
            <p>
              Je peux le refaire pour toi, à ta taille, ou partir de lui pour
              dessiner autre chose : changer le métal, ajouter une rune, ne
              garder qu&apos;une seule feuille.
            </p>
            <div className="avant-commande__actions">
              <Link href="/commande#commande-form" className="bouton-or">
                Commander un bijou
              </Link>
              <Link href="/contact" className="lien-sombre">
                Poser une question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
