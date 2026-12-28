// Vrai si le visiteur a demandé moins d'animations dans son système.
// À appeler côté client, dans un effet ou un gestionnaire d'événement.
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
