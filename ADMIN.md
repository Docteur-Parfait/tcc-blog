# Guide d'utilisation de l'administration

## Accès à l'administration

L'interface d'administration est accessible à l'adresse `/admin` sans authentification.

**⚠️ Important :** En production, vous devriez ajouter une authentification pour sécuriser cette section.

## Pages disponibles

### Dashboard (`/admin`)
- Vue d'ensemble avec statistiques
- Liste des 5 derniers articles
- Liens rapides vers la création et la gestion des articles

### Liste des articles (`/admin/articles`)
- Affichage de tous les articles
- Actions disponibles :
  - **Éditer** : Modifier un article existant
  - **Supprimer** : Supprimer un article (avec confirmation)

### Créer un article (`/admin/articles/new`)
Formulaire de création avec les champs suivants :

- **Titre** : Le titre de l'article (le slug est généré automatiquement)
- **Slug** : URL-friendly (modifiable si nécessaire)
- **Auteur** : Nom de l'auteur
- **URL de l'image de couverture** : URL complète de l'image (ex: https://example.com/image.jpg)
- **Extrait** : Résumé court de l'article
- **Contenu** : Contenu HTML complet de l'article
- **Tags** : Mots-clés séparés par des virgules (ex: technologie, développement, web)

### Éditer un article (`/admin/articles/edit/[id]`)
Même formulaire que la création, pré-rempli avec les données existantes.

## Structure d'un article

```typescript
{
  title: string,           // Titre de l'article
  slug: string,            // URL-friendly (généré automatiquement)
  excerpt: string,         // Résumé court
  content: string,         // Contenu HTML complet
  thumbnailUrl: string,    // URL de l'image de couverture
  author: string,          // Nom de l'auteur
  tags: string[],          // Tableau de tags
  createdAt: Timestamp,    // Date de création (automatique)
  updatedAt: Timestamp     // Date de mise à jour (automatique)
}
```

## Conseils d'utilisation

1. **Images** : Utilisez des URLs d'images hébergées (pas de Firebase Storage)
2. **Contenu HTML** : Vous pouvez utiliser du HTML dans le champ contenu
3. **Tags** : Séparez les tags par des virgules, ils seront automatiquement convertis en tableau
4. **Slug** : Généré automatiquement à partir du titre, mais modifiable si nécessaire
5. **Unicité du slug** : Assurez-vous que chaque article a un slug unique

## Exemple de contenu HTML

```html
<h2>Introduction</h2>
<p>Voici un paragraphe d'introduction.</p>

<h2>Section principale</h2>
<p>Contenu de la section avec un <a href="#">lien</a>.</p>

<ul>
  <li>Premier point</li>
  <li>Deuxième point</li>
</ul>
```

