import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import Link from 'next/link';
import { getLatestArticles } from '@/lib/firebase/articles';

export default async function Home() {
  const articles = await getLatestArticles(8);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#0A1A3F] text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">
                Bienvenue sur TCC Blog
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Découvrez nos articles sur les technologies, le développement et bien plus encore.
                Restez informé et inspirez-vous de nos contenus de qualité.
              </p>
              <Link
                href="/articles"
                className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg transition-colors font-semibold"
              >
                Découvrir les articles
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Derniers articles</h2>
              <Link
                href="/articles"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Voir plus →
              </Link>
            </div>

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Aucun article disponible pour le moment.</p>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Restez informé
              </h2>
              <p className="text-gray-600 mb-8">
                Abonnez-vous à notre newsletter pour recevoir les derniers articles directement dans votre boîte mail.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
