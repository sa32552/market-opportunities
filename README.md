# 🌟 Opportunités de Marché - Site Web Interactif

Un site web professionnel et interactif qui présente les opportunités de marché dans les domaines où il y a des pertes de plus de 1 trillion de dollars, avec des solutions proposées et des graphiques lumineux.

## 🚀 Fonctionnalités

- **Dashboard interactif** avec des graphiques statistiques
- **6 domaines clés** analysés avec des pertes de plus de 1 trillion
- **12 solutions innovantes** proposées pour chaque domaine
- **Graphiques lumineux et animés** utilisant Recharts et Framer Motion
- **Design moderne** avec Tailwind CSS
- **Responsive design** pour tous les appareils
- **Animations fluides** pour une expérience utilisateur optimale

## 📊 Domaines Couverts

1. ⚡ Énergie & Environnement - $4.5T de pertes
2. 🏥 Santé & Pharmaceutique - $3.2T de pertes
3. 💰 Finance & Fintech - $2.8T de pertes
4. 📦 Supply Chain & Logistique - $2.1T de pertes
5. 🔒 Cybersécurité - $1.8T de pertes
6. 🌾 Agriculture & Alimentation - $1.4T de pertes

## 🛠️ Technologies Utilisées

- **React 18** - Framework JavaScript
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS
- **Recharts** - Bibliothèque de graphiques
- **Framer Motion** - Animations fluides

## 📦 Installation

1. **Cloner le projet** (ou télécharger le dossier)
   ```bash
   git clone <votre-repo>
   cd market-opportunities
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement**
   ```bash
   npm start
   ```

4. **Ouvrir votre navigateur**
   ```
   http://localhost:3000
   ```

## 🌐 Déploiement

### Option 1: Netlify (Recommandé)

1. **Construire le projet**
   ```bash
   npm run build
   ```

2. **Déployer sur Netlify**
   - Allez sur [netlify.com](https://www.netlify.com/)
   - Créez un compte ou connectez-vous
   - Faites glisser le dossier `build` vers Netlify
   - Votre site sera en ligne en quelques secondes !

### Option 2: Vercel

1. **Construire le projet**
   ```bash
   npm run build
   ```

2. **Déployer sur Vercel**
   - Allez sur [vercel.com](https://vercel.com/)
   - Créez un compte ou connectez-vous
   - Importez votre projet depuis GitHub ou faites glisser le dossier
   - Votre site sera en ligne automatiquement !

### Option 3: GitHub Pages

1. **Créer un dépôt GitHub** avec votre projet

2. **Installer gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Ajouter les scripts dans package.json**
   ```json
   "homepage": "https://votre-username.github.io/market-opportunities",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

4. **Déployer**
   ```bash
   npm run deploy
   ```

## 📁 Structure du Projet

```
market-opportunities/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Dashboard.tsx
│   │   ├── OpportunityCard.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── marketData.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Personnalisation

### Modifier les couleurs

Editez `tailwind.config.js` pour personnaliser les couleurs du thème :

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* vos couleurs */ },
      secondary: { /* vos couleurs */ },
      accent: { /* vos couleurs */ }
    }
  }
}
```

### Modifier les données

Editez `src/data/marketData.ts` pour ajouter ou modifier les domaines et solutions.

## 📝 Notes

- Toutes les données sont basées sur des estimations de marché et des rapports industriels
- Les graphiques sont interactifs et réactifs
- Le site est optimisé pour les performances

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 🎯 Auteurs

Créé avec ❤️ pour aider à identifier les opportunités de marché les plus importantes de notre époque.

---

**Pour plus d'informations ou des questions, n'hésitez pas à contacter l'équipe du projet.**
