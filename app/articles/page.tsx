import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ArticleCard from '@/components/ArticleCard';
import Pagination from '@/components/Pagination';
import { getAllArticles } from '@/lib/firebase/articles';

interface ArticlesPageProps {
  searchParams: { page?: string };
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const currentPage = parseInt(searchParams.page || '1', 10);
  const pageSize = 20;

  let allArticles: any[] = [];
  let totalPages = 1;

  try {
    allArticles = await getAllArticles();
    totalPages = Math.ceil(allArticles.length / pageSize);
  } catch (error) {
    console.error('Error fetching articles:', error);
  }

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const articles = allArticles.slice(startIndex, endIndex);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Tous les articles
          </h1>

          {articles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
              {totalPages > 1 && (
                <Pagination currentPage={currentPage} totalPages={totalPages} />
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Aucun article disponible pour le moment.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

