import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-[#0A1A3F] text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="text-2xl font-bold">
              Admin TCC Blog
            </Link>
            <Link
              href="/"
              className="text-blue-300 hover:text-white transition-colors"
            >
              Retour au site
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6 border-b border-gray-200 pb-4">
            <div className="flex space-x-4">
              <Link
                href="/admin"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/admin/articles"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 transition-colors"
              >
                Articles
              </Link>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

