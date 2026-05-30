import { GENRES } from '../constants/genres';
import { useFilter } from '../context/FilterContext';

const SORT_OPTIONS = [
  { value: 'default',   label: 'Önerilen (Varsayılan)' },
  { value: 'imdb_desc', label: 'IMDb Puanı: Yüksekten Düşüğe' },
  { value: 'imdb_asc',  label: 'IMDb Puanı: Düşükten Yükseğe' },
  { value: 'year_desc', label: 'Çıkış Yılı: Yeniden Eskiye' },
  { value: 'year_asc',  label: 'Çıkış Yılı: Eskiden Yeniye' },
];

export default function GenreBar({ sortOption, onSortChange }) {
  const { selectedGenreId, setSelectedGenreId } = useFilter();

  return (
    <div className="sticky top-16 z-40 bg-gray-900/95 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">

        {/* Tür butonları — yatay kaydırılabilir alan */}
        <div className="flex gap-2 overflow-x-auto custom-scrollbar flex-1 min-w-0 pb-1">
          {GENRES.map((genre) => {
            const isActive = selectedGenreId === genre.id;
            return (
              <button
                key={genre.id ?? 'all'}
                onClick={() => setSelectedGenreId(genre.id)}
                className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>

        {/* Sıralama dropdown — sağ tarafa sabitli */}
        <div className="flex-shrink-0">
          <select
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-gray-800 text-gray-300 text-sm rounded-lg px-3 py-1.5 border border-gray-700 hover:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer transition-colors"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

      </div>
    </div>
  );
}
