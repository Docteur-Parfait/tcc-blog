import AdminLayout from '@/components/admin/AdminLayout';
import Link from 'next/link';
import { getAllArticles } from '@/lib/firebase/articles';
import { formatDateShort } from '@/lib/utils/date';
import DeleteButton from '@/components/admin/DeleteButton';

export default async function AdminArticlesPage() {
  const articles = await getAllArticles();

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Articles</h1>
          <Link
            href="/admin/articles/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors font-semibold"
          >
            Créer un article
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Titre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Auteur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {articles.map((article) => (
                  <tr key={article.id}>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{article.title}</div>
                      <div className="text-sm text-gray-500">{article.slug}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{article.author}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {formatDateShort(article.createdAt)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        href={`/admin/articles/edit/${article.id}`}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        Éditer
                      </Link>
                      <DeleteButton articleId={article.id!} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-500 mb-4">Aucun article disponible.</p>
            <Link
              href="/admin/articles/new"
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Créer votre premier article
            </Link>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

