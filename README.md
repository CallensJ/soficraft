# Soficraft, site vitrine d'une créatrice de bijoux imaginaire

> Projet portfolio développé pour **[JohanWebStudio](https://johanwebstudio.fr)**.  
> Projet conceptuel : Sophie et ses bijoux n'existent pas, et les formulaires sont des démonstrations  
> qui n'envoient rien. Le site raconte, au fil du défilement, comment un souvenir devient un bijou.

[![Live](https://img.shields.io/badge/Live-soficraft.vercel.app-B9765C?style=flat&logo=vercel&logoColor=white)](https://soficraft.vercel.app)
![TypeScript](https://img.shields.io/badge/TypeScript-45.1%25-3178C6?style=flat&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/Sass%2FCSS-47.6%25-CC6699?style=flat&logo=sass&logoColor=white)

---

## 🚀 Stack

| Catégorie | Technologie |
|-----------|------------|
| Framework | Next.js 16 (App Router), React 19 |
| Langage | TypeScript |
| Styling | Sass (architecture 7-1, BEM) |
| Animations | GSAP (ScrollTrigger), Lenis |
| Formulaires | React Hook Form, Yup, Zod |
| Déploiement | Vercel |

---

## 📁 Architecture

```
soficraft/
├── src/
│   ├── app/          # Pages, sitemap et image de partage (App Router)
│   ├── components/   # Composants, rangés par page
│   ├── data/         # Les dix bijoux de la galerie
│   └── styles/       # Sass, architecture 7-1
└── public/           # Assets statiques (images, fonts)
```

---

## ✨ Points forts

- **Récit au défilement** : sur l'accueil, un souvenir devient un croquis, du métal, puis un bijou
- **Commande en quatre étapes** : validation par étape, ajout d'images, thème repris depuis l'accueil
- **Mouvement réduit respecté** : tout le contenu reste visible sans animation
- **Sass sur mesure** : aucun framework d'interface
- **Adapté au mobile et au clavier**

---

## ⚙️ Installation locale

```bash
git clone https://github.com/CallensJ/soficraft.git
cd soficraft
npm install
npm run dev
```

---

## 🌐 Live

[soficraft.vercel.app](https://soficraft.vercel.app)

---

> Projet portfolio — [JohanWebStudio](https://johanwebstudio.fr)  
> Développé par [Johan Callens](https://github.com/CallensJ)
