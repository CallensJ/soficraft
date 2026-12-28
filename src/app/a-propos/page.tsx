import type { Metadata } from "next";
import Link from "next/link";
import FaconDeTravailler from "../../components/about/FaconDeTravailler";
import ParcoursSophie from "../../components/about/ParcoursSophie";
import Ouverture from "../../components/common/Ouverture";

export const metadata: Metadata = {
  title: "Sophie, infirmière et créatrice de bijoux",
  description:
    "L'atelier de son père, les gardes à l'hôpital, puis les premiers bijoux : Sophie raconte comment Soficraft a commencé.",
};

export default function AboutPage() {
  return (
    <main className="page-about">
      <Ouverture
        titre="Je m'appelle Sophie, et j'ai deux métiers"
        image="/images/about/about-portrait.png"
        imageAlt="Portrait de Sophie devant une bibliothèque"
        cadrage="center 20%"
      >
        <p>
          La journée, je suis infirmière. Le soir, je fais des bijoux, comme mon
          père avant moi. On me demande souvent comment les deux vont ensemble.
          Voici la réponse.
        </p>
      </Ouverture>

      <ParcoursSophie />
      <FaconDeTravailler />

      <Ouverture
        titre="Et toi, qu'est-ce que tu me raconterais ?"
        image="/images/gallery/HeroImage.webp"
        imageAlt="Collier et bracelet en argent aux pierres vertes, posés sur une pierre en forêt"
        finDePage
      >
        <p>
          Un souvenir, une personne, un livre, un endroit : tous mes bijoux
          partent de là.
        </p>
        <div className="ouverture__actions">
          <Link href="/commande" className="bouton-or">
            Raconter mon histoire
          </Link>
          <Link href="/galerie" className="lien-clair">
            Voir les bijoux
          </Link>
        </div>
      </Ouverture>
    </main>
  );
}
