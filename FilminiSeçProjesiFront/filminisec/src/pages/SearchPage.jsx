import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchMovies } from '../services/movieService';
import Navbar from '../components/Navbar';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) return;

    const fetchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        setError('Arama sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-24 pb-10">

        {/* Başlık ve geri dön */}
        <div className="flex items-center gap-4 mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Geri Dön
          </Link>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Arama Sonuçları:{' '}
              <span className="text-indigo-400">"{query}"</span>
            </h2>
            {!loading && !error && (
              <p className="text-sm text-gray-500 mt-0.5">
                {movies.length > 0
                  ? `${movies.length} film bulundu`
                  : 'Sonuç bulunamadı'}
              </p>
            )}
          </div>
        </div>

        {/* İçerik */}
        {loading && <LoadingSpinner />}
        {error && !loading && (
          <ErrorMessage message={error} onRetry={() => window.location.reload()} />
        )}
        {!loading && !error && <MovieGrid movies={movies} />}
      </main>
    </>
  );
}

