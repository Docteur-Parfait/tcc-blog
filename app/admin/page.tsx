import AdminLayout from '@/components/admin/AdminLayout';
import Link from 'next/link';
import { getLatestArticles } from '@/lib/firebase/articles';

export default async function AdminDashboard() {
  const articles = await getLatestArticles(5);

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Articles</h3>
            <p className="text-3xl font-bold text-blue-600">{articles.length}</p>
            <p className="text-sm text-blue-700 mt-2">Articles récents</p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-2">Actions</h3>
            <Link
              href="/admin/articles/new"
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              Créer un article →
            </Link>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
            <h3 className="text-lg font-semibold text-purple-900 mb-2">Gestion</h3>
            <Link
              href="/admin/articles"
              className="text-purple-600 hover:text-purple-700 font-semibold"
            >
              Voir tous les articles →
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Articles récents</h2>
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
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {articles.map((article) => (
                    <tr key={article.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{article.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{article.author}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link
                          href={`/admin/articles/edit/${article.id}`}
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          Éditer
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <p className="text-gray-500">Aucun article disponible.</p>
              <Link
                href="/admin/articles/new"
                className="text-blue-600 hover:text-blue-700 font-semibold mt-4 inline-block"
              >
                Créer votre premier article
              </Link>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

