# Dev Portfolio - React Modern

Un portfolio moderne et responsive construit avec React, TailwindCSS et React Router.

## 🎨 Fonctionnalités

- ✅ **Accueil dynamique** - Hero section avec animations
- ✅ **Grille de projets** - Showcase de vos meilleurs travaux
- ✅ **Section compétences** - Display de vos technologies
- ✅ **Formulaire de contact** - Intégration formulaire dynamique
- ✅ **Navigation fixe** - Menu responsive avec mobile support
- ✅ **Animations** - Transitions smooth et hover effects
- ✅ **Design moderne** - Gradient, glass-morphism et dark mode
- ✅ **TailwindCSS** - Styling complet avec utility classes

## 📋 Structure du Projet

```
devportfolio/
├── src/
│   ├── pages/
│   │   ├── Home.jsx          # Page d'accueil avec hero section
│   │   ├── Projects.jsx      # Grille responsive des projets
│   │   ├── Skills.jsx        # Section compétences avec icônes
│   │   └── Contact.jsx       # Formulaire de contact
│   ├── components/
│   │   ├── Header.jsx        # Navigation fixe avec menu mobile
│   │   └── Footer.jsx        # Footer avec liens sociaux
│   ├── App.jsx               # Configuration principale + React Router
│   ├── main.jsx              # Point d'entrée React
│   ├── index.css             # Styles globaux + animations
│   └── App.css               # Animations spécifiques
├── index.html                # HTML principal
├── package.json              # Dépendances du projet
├── vite.config.js            # Configuration Vite
├── tailwind.config.js        # Configuration TailwindCSS
└── postcss.config.js         # Configuration PostCSS (automatique)

```

## 🚀 Installation & Démarrage

### 1. Installer les dépendances

```bash
npm install
```

### 2. Démarrer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à `http://localhost:5173`

### 3. Build pour la production

```bash
npm run build
```

## 📦 Dépendances

- **React** 18.2.0 - Librairie UI
- **React DOM** 18.2.0 - Rendu React dans le DOM
- **React Router DOM** 6.20.0 - Routing et navigation
- **React Icons** 4.12.0 - Icônes SVG
- **TailwindCSS** 3.4.1 - Framework CSS
- **Vite** 5.0.0 - Bundler et dev server

## 🎯 Pages et Composants

### Header
- Navigation fixe avec logo
- Menu mobile responsive
- Liens actifs avec indication visuelle
- Icônes pour chaque section

### Home
- Hero section avec avatar
- Présentation personnelle
- CTA buttons (Projets, Contact)
- Section features (Moderne, Responsive, Performant)

### Projects
- Grille responsive (1-3 colonnes)
- Cartes projet avec image, titre, description
- Tags technologiques
- Boutons GitHub et Demo
- Animations au chargement

### Skills
- 4 catégories de compétences
- Icônes avec couleurs spécifiques
- Stats (Années d'expérience, Projets, Technologies)
- Layout responsive

### Contact
- Formulaire avec 4 champs (Nom, Email, Sujet, Message)
- Validation basique
- Informations de contact (Email, Tel, Localisation)
- Liens réseaux sociaux
- Feedback de soumission

### Footer
- Branding et description
- Navigation rapide
- Liens sociaux

## 🎨 Customization

### Modifier les informations personnelles

Dans `src/pages/Home.jsx`:
```javascript
- Changer le nom et titre
- Remplacer l'URL de l'avatar
- Modifier la bio
```

Dans `src/pages/Contact.jsx`:
```javascript
- Ajouter votre email
- Votre numéro de téléphone
- Vos liens sociaux
```

### Ajouter vos projets

Modifiez l'array `projects` dans `src/pages/Projects.jsx`:
```javascript
const projects = [
  {
    id: 1,
    title: 'Nom du projet',
    description: 'Description...',
    image: 'URL_IMAGE',
    technologies: ['Tech1', 'Tech2'],
    github: 'https://github.com/...',
    live: 'https://...',
  },
  // ...
]
```

### Personnaliser les couleurs

Modifiez `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      // Vos couleurs personnalisées
    }
  }
}
```

## 🎬 Animations Personnalisées

Disponibles dans `tailwind.config.js`:
- `fadeIn` - Apparition progressive
- `slideUp` - Glissement vers le haut
- `slideDown` - Glissement vers le bas
- `float` - Animation flottante (avatar)

Utilisez-les avec les classes Tailwind:
```html
<div class="animate-slideUp">Contenu</div>
```

## 🔗 Intégration Services Externes

### Formulaire de contact

Actuellement, le formulaire log les données dans la console. Pour l'intégrer:

**Option 1: Emailjs**
```bash
npm install @emailjs/browser
```

**Option 2: Formspree**
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

**Option 3: Backend personnel**
Changez le `handleSubmit` pour un fetch vers votre API.

## 📱 Responsive Design

- Mobile first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation mobile avec hamburger menu
- Images et grille adaptatives

## ⚡ Performance

- Code splitting automatique avec Vite
- TailwindCSS purge (prod)
- Images optimisées
- Lazy loading sur les sections

## 🌐 Déploiement

### Vercel (Recommandé)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop le dossier 'dist'
```

### GitHub Pages
Modifiez `vite.config.js`:
```javascript
export default {
  base: '/nom-repo/',
  // ...
}
```

## 🐛 Troubleshooting

**Le styling TailwindCSS ne s'applique pas:**
- Vérifiez que `postcss.config.js` existe (créez-le si absent)
- Redémarrez le serveur de dev

**React Router ne fonctionne pas:**
- Assurez-vous que `<BrowserRouter>` enveloppe l'app
- Les paths doivent commencer par `/`

**Les animations ne s'affichent pas:**
- Vérifiez `index.css` et `App.css`
- Les classes d'animation doivent être dans le HTML

## 📄 Licence

MIT - Libre d'utilisation

## 👨‍💻 Auteur

Portfolio créé avec ❤️

---

**Pour des questions ou améliorations, n'hésitez pas à contribuer!**
