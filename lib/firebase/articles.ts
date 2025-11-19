import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  startAfter,
  where,
  Timestamp,
  QueryDocumentSnapshot,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';

export interface Article {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnailUrl: string;
  author: string;
  tags: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const articlesCollection = collection(db, 'articles');

export async function getAllArticles(): Promise<Article[]> {
  const q = query(
    articlesCollection,
    orderBy('createdAt', 'desc')
  );

  const snapshot = await getDocs(q);
  const articles: Article[] = [];
  
  snapshot.forEach((doc) => {
    articles.push({ id: doc.id, ...doc.data() } as Article);
  });

  return articles;
}

export async function getArticles(
  pageSize: number = 20,
  lastDoc?: QueryDocumentSnapshot<DocumentData>
): Promise<{ articles: Article[]; lastDoc: QueryDocumentSnapshot<DocumentData> | null }> {
  let q = query(
    articlesCollection,
    orderBy('createdAt', 'desc'),
    limit(pageSize)
  );

  if (lastDoc) {
    q = query(
      articlesCollection,
      orderBy('createdAt', 'desc'),
      startAfter(lastDoc),
      limit(pageSize)
    );
  }

  const snapshot = await getDocs(q);
  const articles: Article[] = [];
  
  snapshot.forEach((doc) => {
    articles.push({ id: doc.id, ...doc.data() } as Article);
  });

  const newLastDoc = snapshot.docs[snapshot.docs.length - 1] || null;

  return { articles, lastDoc: newLastDoc };
}

export async function getLatestArticles(count: number = 8): Promise<Article[]> {
  const q = query(
    articlesCollection,
    orderBy('createdAt', 'desc'),
    limit(count)
  );

  const snapshot = await getDocs(q);
  const articles: Article[] = [];
  
  snapshot.forEach((doc) => {
    articles.push({ id: doc.id, ...doc.data() } as Article);
  });

  return articles;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const q = query(articlesCollection, where('slug', '==', slug));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Article;
}

export async function getArticleById(id: string): Promise<Article | null> {
  const docRef = doc(db, 'articles', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return { id: docSnap.id, ...docSnap.data() } as Article;
}

export async function getSimilarArticles(
  currentArticleId: string,
  tags: string[],
  limitCount: number = 4
): Promise<Article[]> {
  if (tags.length === 0) {
    return [];
  }

  const q = query(
    articlesCollection,
    where('tags', 'array-contains-any', tags),
    limit(limitCount + 1)
  );

  const snapshot = await getDocs(q);
  const articles: Article[] = [];

  snapshot.forEach((doc) => {
    const article = { id: doc.id, ...doc.data() } as Article;
    if (article.id !== currentArticleId) {
      articles.push(article);
    }
  });

  return articles.slice(0, limitCount);
}

export async function createArticle(articleData: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const now = Timestamp.now();
  
  // Validation et nettoyage des données
  const article = {
    title: articleData.title.trim(),
    slug: articleData.slug.trim(),
    excerpt: articleData.excerpt.trim(),
    content: articleData.content.trim(),
    thumbnailUrl: articleData.thumbnailUrl.trim() || '',
    author: articleData.author.trim(),
    tags: Array.isArray(articleData.tags) ? articleData.tags.filter(tag => tag.trim().length > 0) : [],
    createdAt: now,
    updatedAt: now,
  };

  // Vérification que les champs requis ne sont pas vides
  if (!article.title || !article.slug || !article.excerpt || !article.content || !article.author) {
    throw new Error('Tous les champs requis doivent être remplis');
  }

  const docRef = await addDoc(articlesCollection, article);
  return docRef.id;
}

export async function updateArticle(
  id: string,
  articleData: Partial<Omit<Article, 'id' | 'createdAt'>>,
): Promise<void> {
  const docRef = doc(db, 'articles', id);
  await updateDoc(docRef, {
    ...articleData,
    updatedAt: Timestamp.now(),
  });
}

export async function deleteArticle(id: string): Promise<void> {
  const docRef = doc(db, 'articles', id);
  await deleteDoc(docRef);
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

