// ============================================================
// ACCUEIL 5 : AVANT DE TE LANCER
// Aucun mouvement ici. Les chiffres viennent de la FAQ de la
// page Commande : les changer aux deux endroits.
// ============================================================

export default function AvantCommande() {
  return (
    <section className="avant-commande" aria-labelledby="avant-commande-titre">
      <div className="avant-commande__contenu">
        <h2 id="avant-commande-titre" className="avant-commande__titre">
          Avant de te lancer
        </h2>
        <p>
          Tu vois le croquis avant que je touche au métal, et je te donne le
          prix exact en même temps. Une bague simple coûte entre 80 et
          200&nbsp;€, un collier ou un bracelet entre 120 et 400&nbsp;€. La
          livraison est offerte en France.
        </p>
      </div>
    </section>
  );
}
