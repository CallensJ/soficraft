import type { Metadata } from "next";
import Link from "next/link";
import Ouverture from "../../components/common/Ouverture";
import ContactForm from "../../components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Écrire à Sophie",
  description:
    "Une question sur un bijou ou une idée encore floue ? Quelques lignes suffisent. L'atelier de Sophie est à Lyon.",
};

export default function ContactPage() {
  return (
    <main className="page-contact">
      <Ouverture
        titre="Écris-moi"
        image="/images/gallery/workshop.jpg"
        imageAlt="L'atelier de Sophie en fin de journée, établis en bois et lampe allumée"
      >
        <p>
          Une question sur un bijou, une idée encore floue, l&apos;envie
          d&apos;en parler avant de te lancer : quelques lignes suffisent. Mon
          atelier est à Lyon, et comme je travaille à l&apos;hôpital,
          j&apos;écris surtout le soir.
        </p>
        <p>
          Si tu sais déjà ce que tu aimerais,{" "}
          <Link href="/commande#commande-form" className="ouverture__lien">
            passe plutôt par la commande
          </Link>
          .
        </p>
      </Ouverture>

      <ContactForm />
    </main>
  );
}
