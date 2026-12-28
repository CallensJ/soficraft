// ============================================================
// À PROPOS : MA FAÇON DE TRAVAILLER
// Passage calme, sans mouvement. Reprend la mise en page de
// « Avant de te lancer » (accueil).
// ============================================================

export default function FaconDeTravailler() {
  return (
    <section className="avant-commande" aria-labelledby="facon-titre">
      <div className="avant-commande__contenu">
        <h2 id="facon-titre" className="avant-commande__titre">
          Ma façon de travailler
        </h2>
        <div>
          <p>
            Je fais chaque bijou à la main, un seul à la fois, et je n&apos;en
            accepte que quelques-uns par mois. C&apos;est ce que me laissent mes
            gardes, et c&apos;est aussi le rythme que je préfère.
          </p>
          <p>
            Je travaille l&apos;argent massif, l&apos;or recyclé et des pierres
            naturelles dont je connais l&apos;origine. Ce sont des matières qui
            durent, qui se réparent et qui vieillissent bien.
          </p>
        </div>
      </div>
    </section>
  );
}
