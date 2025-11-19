import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import Image from 'next/image';
import Link from 'next/link';
import { getArticleBySlug, getSimilarArticles } from '@/lib/firebase/articles';
import { formatDate } from '@/lib/utils/date';
import { notFound } from 'next/navigation';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const similarArticles = article.id && article.tags.length > 0
    ? await getSimilarArticles(article.id, article.tags, 4)
    : [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 bg-white">
        <article className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/articles"
            className="text-blue-600 hover:text-blue-700 mb-6 inline-block"
          >
            ← Retour aux articles
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {article.title}
          </h1>

          <div className="flex items-center space-x-4 text-gray-600 mb-8">
            <span className="font-semibold">{article.author}</span>
            <span>•</span>
            <span>{formatDate(article.createdAt)}</span>
          </div>

          {article.thumbnailUrl && (
            <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
              <Image
                src={article.thumbnailUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {article.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div
            className="prose prose-lg max-w-none mb-12 text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {similarArticles.length > 0 && (
            <section className="mt-16 pt-12 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Articles similaires
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {similarArticles.map((similarArticle) => (
                  <ArticleCard key={similarArticle.id} article={similarArticle} />
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}

