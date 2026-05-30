import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById } from '../services/movieService';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovie = async () => {
    // Guard clause: geçersiz id ile istek atılmasını önle
    if (!id || id === 'undefined') {
      setError('Geçersiz film ID\'si.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await getMovieById(id);
      setMovie(data);
    } catch (err) {
      setError('Film detayları yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, [id]);

  // cast: backend'den String olarak geliyor, virgülle bölüp dizi yapıyoruz
  const castList = movie?.cast
    ? movie.cast.split(',').map((a) => a.trim()).filter(Boolean)
    : [];

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pt-24 pb-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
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

        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage message={error} onRetry={fetchMovie} />}

        {!loading && !error && movie && (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Poster */}
            <div className="w-full md:w-1/3 shrink-0">
              <img
                src={movie?.posterUrl}
                alt={movie?.name}
                className="w-full rounded-xl shadow-2xl"
                onError={(e) => {
                  e.target.src =
                    'data:image/svg+xml,' +
                    encodeURIComponent(
                      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><rect width="400" height="600" fill="%231f2937"/><text x="200" y="300" text-anchor="middle" fill="%236b7280" font-size="18">Film Afisi</text></svg>'
                    );
                }}
              />
            </div>

            {/* Bilgiler */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {movie?.name}
              </h1>

              <div className="flex items-center gap-4 mt-3">
                {movie?.year && (
                  <span className="text-gray-400 text-sm">{movie.year}</span>
                )}
                {movie?.imdbRating && (
                  <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {movie.imdbRating}
                  </span>
                )}
              </div>

              {/* Konu */}
              {movie?.synopsis && (
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-white mb-2">Konu</h2>
                  <p className="text-gray-300 leading-relaxed">{movie.synopsis}</p>
                </div>
              )}

              {/* Oyuncular */}
              {castList.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-white mb-3">
                    Başrol Oyuncuları
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {castList.map((actor, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-gray-800 text-gray-300 rounded-full text-sm"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              )}


              {/* Şimdi İzle Butonu */}
              {movie?.watchUrl && (
                <a
                  href={movie.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-8 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-lg transition-colors shadow-lg shadow-indigo-500/25"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Şimdi İzle
                </a>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
