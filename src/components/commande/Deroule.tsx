// ============================================================
// COMMANDE : COMMENT ÇA SE PASSE
// Délais et paiement : garder les mêmes réponses dans la FAQ.
// ============================================================

const ETAPES = [
  {
    titre: "Le croquis",
    duree: "1 à 2 jours",
    texte:
      "Je lis ce que tu m'as raconté et je dessine une première idée. On la reprend ensemble jusqu'à ce qu'elle te parle, et je te donne le prix exact.",
  },
  {
    titre: "Le métal",
    duree: "1 à 2 semaines",
    texte:
      "Une fois le croquis validé, tu règles ta commande et je me mets à l'établi. Avant cela, tu ne paies rien.",
  },
  {
    titre: "Le voyage",
    duree: "2 à 5 jours",
    texte:
      "Ton bijou part dans un colis suivi et assuré. La livraison est offerte en France.",
  },
];

export default function Deroule() {
  return (
    <section className="avant-commande" aria-labelledby="deroule-titre">
      <div className="avant-commande__contenu">
        <h2 id="deroule-titre" className="avant-commande__titre">
          Comment ça se passe
        </h2>
        <ol className="deroule">
          {ETAPES.map(({ titre, duree, texte }) => (
            <li key={titre} className="deroule__etape">
              <h3 className="deroule__titre">{titre}</h3>
              <p className="deroule__duree">{duree}</p>
              <p>{texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
