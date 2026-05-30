import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-gray-600">404</h1>
      <p className="text-xl text-gray-400 mt-4">Sayfa bulunamadı</p>
      <p className="text-gray-500 mt-2">
        Aradığınız sayfa mevcut değil veya taşınmış olabilir.
      </p>
      <Link
        to="/"
        className="mt-8 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
      >
        Ana Sayfaya Dön
      </Link>
    </div>
  );
}
