// ============================================================
// PAGE D'ACCUEIL — SOFICRAFT
// Route : /
// Du souvenir au bijou : l'histoire du visiteur devient un
// croquis, du métal, puis un bijou porté.
// ============================================================

import AvantCommande from "../components/homepage/AvantCommande";
import FinAccueil from "../components/homepage/FinAccueil";
import NaissanceBijou from "../components/homepage/NaissanceBijou";
import SophieSection from "../components/homepage/SophieSection";
import UniversBijoux from "../components/homepage/UniversBijoux";

export default function HomePage() {
  return (
    <main className="page-home">
      <NaissanceBijou />
      <SophieSection />
      <UniversBijoux />
      <AvantCommande />
      <FinAccueil />
    </main>
  );
}
