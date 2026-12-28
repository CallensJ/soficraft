// ════════════════════════════════════════════════════════════════════════════
// GALLERY DATA — SOFICRAFT
// Interfaces TypeScript + données des 3 collections (10 créations)
// ════════════════════════════════════════════════════════════════════════════

export type BijouxType = "bagues" | "colliers" | "bracelets" | "boucles";

export interface Creation {
  id: string;
  title: string;
  description: string;
  materials: string;
  univers?: string; // Ancien affichage, plus utilisé
  image: string;
  imageAlt: string;
  side: "left" | "right";
  type: BijouxType;
}

export interface Collection {
  id: string;
  name: string;
  tagline: string;
  creations: Creation[];
}

// ════════════════════════════════════════════════════════════════════════════
// COLLECTION 1 — CELTIQUE
// ════════════════════════════════════════════════════════════════════════════

const collectionCeltique: Collection = {
  id: "celtique",
  name: "Les forêts anciennes",
  tagline: "Des feuilles, des runes et des nœuds, venus des légendes celtiques.",
  creations: [
    {
      id: "foret-ancienne",
      title: "Collier de la Forêt Ancienne",
      description:
        "Des feuilles d'argent, découpées et gravées une à une, se suivent autour du cou comme une lisière. Je les ai voulues toutes un peu différentes, parce qu'aucune feuille n'est identique à sa voisine. C'est le premier bijou que j'ai osé porter dehors.",
      materials: "Argent 925, chaîne ajustable",
      image: "/images/gallery/forest-necklace.webp",
      imageAlt:
        "Collier de la Forêt Ancienne — argent sterling avec feuilles celtiques",
      side: "left",
      type: "colliers",
    },
    {
      id: "runes-protectrices",
      title: "Bracelet des Runes Protectrices",
      description:
        "Trois médaillons, trois runes : la protection, la force, la clarté. On les sent sous les doigts quand on ferme le bracelet le matin, un peu comme on vérifie ses clés avant de sortir.",
      materials: "Or blanc 14 carats, runes en relief, chaîne ajustable",
      image: "/images/gallery/runes-protectrices.png",
      imageAlt:
        "Bracelet des Runes Protectrices — or blanc avec trois runes en relief",
      side: "right",
      type: "bracelets",
    },
    {
      id: "triquetra",
      title: "Bague de la Triquetra",
      description:
        "Un seul fil d'or qui fait trois boucles et revient à son point de départ. Ce nœud est gravé sur de très vieilles pierres celtiques. Chacun y met ses trois à lui : hier, aujourd'hui et demain, ou trois personnes d'une même famille.",
      materials: "Or rose 14 carats, taille ajustable",
      image: "/images/gallery/triquetra.png",
      imageAlt:
        "Bague de la Triquetra — or rose avec symbole triquetra en relief",
      side: "left",
      type: "bagues",
    },
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// COLLECTION 2 — LUNAIRE
// ════════════════════════════════════════════════════════════════════════════

const collectionLunaire: Collection = {
  id: "lunaire",
  name: "La nuit",
  tagline: "La lune, les étoiles, et l'heure où la maison dort.",
  creations: [
    {
      id: "lune-argentee",
      title: "Collier de la Lune Argentée",
      description:
        "Un croissant d'argent martelé à la main. Chaque coup laisse une petite facette, si bien que la lune ne renvoie jamais tout à fait la même lumière. On oublie qu'on la porte, jusqu'à ce qu'on passe près d'une lampe.",
      materials: "Argent 925 martelé, chaîne fine ajustable",
      image: "/images/gallery/lune-argentee.png",
      imageAlt:
        "Collier de la Lune Argentée — argent sterling avec lune martelée",
      side: "right",
      type: "colliers",
    },
    {
      id: "etoiles-veileuses",
      title: "Bracelet des Étoiles Veilleuses",
      description:
        "Quelques étoiles sur une chaîne très fine, espacées sans régularité, comme dans le ciel. J'y ai pensé pendant une garde, devant une fenêtre du quatrième étage, à l'heure où tout le service dort enfin.",
      materials: "Or blanc 14 carats, chaîne fine ajustable",
      image: "/images/gallery/etoiles-veileuses.png",
      imageAlt:
        "Bracelet des Étoiles Veilleuses — or blanc avec étoiles en relief",
      side: "left",
      type: "bracelets",
    },
    {
      id: "anneau-minuit",
      title: "Anneau de Minuit",
      description:
        "De loin, un anneau tout simple. De près, une lune et des étoiles en font le tour, si finement gravées qu'il faut une lumière rasante pour les voir. C'est un bijou que l'on garde un peu pour soi.",
      materials: "Or jaune 14 carats, taille ajustable",
      image: "/images/gallery/anneau-minuit.png",
      imageAlt: "Anneau de Minuit — or jaune avec lune et étoiles en relief",
      side: "right",
      type: "bagues",
    },
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// COLLECTION 3 — ÉLÉMENTAIRE
// ════════════════════════════════════════════════════════════════════════════

const collectionElementaire: Collection = {
  id: "elementaire",
  name: "Les éléments",
  tagline: "L'eau, la terre, le feu et l'air, et ce qu'ils deviennent ensemble.",
  creations: [
    {
      id: "quatre-elements",
      title: "Collier des Quatre Éléments",
      description:
        "Une goutte, un triangle de terre, une flamme, une spirale de vent. Quatre petits pendentifs qui bougent ensemble et tintent à peine. Tu peux n'en garder qu'un, ou porter les quatre les jours où tu n'arrives pas à choisir.",
      materials: "Argent 925, quatre pendentifs, chaîne ajustable",
      image: "/images/gallery/quatre-elements.png",
      imageAlt:
        "Collier des Quatre Éléments — argent sterling avec pendentifs élémentaires",
      side: "left",
      type: "colliers",
    },
    {
      id: "racines-profondes",
      title: "Bracelet Racines Profondes",
      description:
        "L'or court dans l'argent noirci comme des racines sous la mousse. Je n'ai pas poli la surface : elle accroche un peu le doigt, et c'est voulu. Le bracelet est large, il a du poids, on sait qu'on le porte.",
      materials: "Or et argent mêlés, bracelet rigide ajustable",
      image: "/images/gallery/racines-profondes.png",
      imageAlt:
        "Bracelet Racines Profondes — or et argent avec motif racines texturé",
      side: "right",
      type: "bracelets",
    },
    {
      id: "ailes-liberees",
      title: "Bague des Ailes Libérées",
      description:
        "Deux ailes posées sur un anneau très simple. J'ai recommencé trois fois l'écart entre elles, pour qu'on ne sache pas si elles vont s'ouvrir ou se refermer. Je l'ai dessinée en pensant à un départ.",
      materials: "Or blanc 14 carats, taille ajustable",
      image: "/images/gallery/ailes-liberees.png",
      imageAlt: "Bague des Ailes Libérées — or blanc avec ailes en relief",
      side: "left",
      type: "bagues",
    },
    {
      id: "alchimie-interieure",
      title: "Collier de l'Alchimie Intérieure",
      description:
        "Un cercle, un carré et un triangle pris les uns dans les autres, d'après les vieux dessins des alchimistes. À plat, il paraît sévère. Sur sa chaîne, il tourne, et les formes changent sans arrêt de place.",
      materials: "Argent 925, chaîne fine ajustable",
      image: "/images/gallery/alchimie-interieure.png",
      imageAlt:
        "Collier de l'Alchimie Intérieure — argent sterling avec pendentif géométrique",
      side: "right",
      type: "colliers",
    },
  ],
};

// ════════════════════════════════════════════════════════════════════════════
// EXPORT
// ════════════════════════════════════════════════════════════════════════════

export const collections: Collection[] = [
  collectionCeltique,
  collectionLunaire,
  collectionElementaire,
];

export { collectionCeltique, collectionLunaire, collectionElementaire };
