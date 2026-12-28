import type { Metadata } from "next";
import FAQ from "../../components/commande/FAQ";
import Deroule from "../../components/commande/Deroule";
import FormWizard from "../../components/commande/FormWizard";
import Ouverture from "../../components/common/Ouverture";

export const metadata: Metadata = {
  title: "Commander un bijou sur mesure",
  description:
    "Quelques questions pour raconter ton histoire, un croquis à valider ensemble, puis un bijou fait main. Prix, délais et réponses aux questions courantes.",
};

export default function CommandePage() {
  return (
    <main className="commande-page">
      <Ouverture
        titre="Par quoi commence ton histoire ?"
        image="/images/collections/commande.webp"
        imageAlt="Sophie assemble un pendentif au-dessus de ses croquis"
        format="pleine"
        cadrage="70% center"
      >
        <p>
          Quelques questions suffisent pour que je commence à dessiner. Tu peux
          venir avec une image, un souvenir ou trois mots.
        </p>
        <div className="ouverture__actions">
          <a href="#commande-form" className="bouton-or">
            Commencer
          </a>
        </div>
      </Ouverture>

      <Deroule />

      <section className="commande-page__form-section">
        <FormWizard />
      </section>

      <section className="commande-page__faq-section">
        <FAQ />
      </section>
    </main>
  );
}
