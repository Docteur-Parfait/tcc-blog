# TCC Blog

Application de blog professionnelle développée avec Next.js, React, TypeScript, TailwindCSS et Firebase Firestore.

## 🚀 Fonctionnalités

- **Page d'accueil** : Hero section, liste des 8 derniers articles, formulaire newsletter
- **Liste des articles** : Pagination avec 20 articles par page
- **Détail d'un article** : Affichage complet avec articles similaires
- **Page contact** : Formulaire de contact avec enregistrement Firestore
- **Section Admin** : Interface complète de gestion des articles (CRUD)
  - Dashboard
  - Liste des articles
  - Création d'articles
  - Édition d'articles
  - Suppression d'articles

## 🛠️ Technologies

- Next.js 16
- React 19
- TypeScript
- TailwindCSS 4
- Firebase Firestore

## 📦 Installation

1. Clonez le repository
2. Installez les dépendances :
```bash
npm install
```

3. Configurez Firebase :
   - Créez un projet Firebase
   - Copiez `.env.example` vers `.env.local`
   - Remplissez les variables d'environnement avec vos clés Firebase

4. Lancez le serveur de développement :
```bash
npm run dev
```

## 🔧 Configuration Firebase

Créez un fichier `.env.local` avec les variables suivantes :

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## 📝 Structure Firestore

### Collection `articles`
```typescript
{
  title: string,
  slug: string,
  excerpt: string,
  content: string, // HTML
  thumbnailUrl: string, // URL de l'image
  author: string,
  tags: string[],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Collection `newsletter`
```typescript
{
  email: string,
  createdAt: Timestamp
}
```

### Collection `messages`
```typescript
{
  name: string,
  email: string,
  message: string,
  createdAt: Timestamp
}
```

## 🎨 Design

- Thème bleu foncé (#0A1A3F)
- Design minimaliste et professionnel
- Responsive design
- Pas d'emojis
- Pas de gradients flashy

## 📄 Pages

- `/` - Page d'accueil
- `/articles` - Liste des articles
- `/articles/[slug]` - Détail d'un article
- `/contact` - Page de contact
- `/admin` - Dashboard admin
- `/admin/articles` - Liste des articles (admin)
- `/admin/articles/new` - Créer un article
- `/admin/articles/edit/[id]` - Éditer un article

## 🚀 Déploiement

L'application est prête à être déployée sur Vercel, Netlify ou tout autre hébergeur compatible Next.js.

## 📝 Notes

- Les images sont ajoutées via des URLs (pas de Firebase Storage)
- L'admin est accessible sans authentification (à sécuriser en production)
- Le slug est généré automatiquement à partir du titre
