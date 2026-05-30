import { useState, useEffect, useCallback, useMemo } from 'react';
import { useFilter } from '../context/FilterContext';
import { getMoviesByPlatform } from '../services/movieService';
import Navbar from '../components/Navbar';
import GenreBar from '../components/GenreBar';
import MovieGrid from '../components/MovieGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function HomePage() {
  const { selectedPlatformId, selectedGenreId } = useFilter();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('default');

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMoviesByPlatform(selectedPlatformId, selectedGenreId);
      setMovies(data);
    } catch (err) {
      setError('Filmler yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  }, [selectedPlatformId, selectedGenreId]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Orijinal diziyi mutasyona uğratmadan sırala
  const sortedMovies = useMemo(() => {
    const copy = [...movies];
    switch (sortOption) {
      case 'imdb_desc':
        return copy.sort((a, b) => (b.imdbRating ?? 0) - (a.imdbRating ?? 0));
      case 'imdb_asc':
        return copy.sort((a, b) => (a.imdbRating ?? 0) - (b.imdbRating ?? 0));
      case 'year_desc':
        return copy.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
      case 'year_asc':
        return copy.sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
      default:
        return copy;
    }
  }, [movies, sortOption]);

  return (
    <>
      <Navbar />
      <GenreBar sortOption={sortOption} onSortChange={setSortOption} />
      <main className="max-w-7xl mx-auto px-4 pt-28 pb-10">
        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage message={error} onRetry={fetchMovies} />}
        {!loading && !error && <MovieGrid movies={sortedMovies} />}
      </main>
    </>
  );
}
