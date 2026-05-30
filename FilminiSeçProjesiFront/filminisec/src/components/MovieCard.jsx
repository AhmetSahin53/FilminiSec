import { Link } from 'react-router-dom';
import { PLATFORMS } from '../constants/platforms';
import { useWheel } from '../context/WheelContext';

// Platform adından renk eşleştirmesi — birden fazla platform varsa ilkini kullan
function getPlatformColor(platformName) {
  if (!platformName) return null;
  const firstName = platformName.split(' · ')[0].trim();
  const found = PLATFORMS.find(
    (p) => p.name.toLowerCase() === firstName.toLowerCase()
  );
  return found ? found.color : '#4f46e5'; // bulunamazsa varsayılan indigo
}

export default function MovieCard({ movie }) {
  const badgeColor = getPlatformColor(movie.platformName);
  const { addToWheel, removeFromWheel, isInWheel } = useWheel();
  const inWheel = isInWheel(movie.id);

  const handleWheelToggle = (e) => {
    e.preventDefault();   // Link navigasyonunu engelle
    e.stopPropagation();
    inWheel ? removeFromWheel(movie.id) : addToWheel(movie);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="group block">
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group-hover:scale-105">

        {/* Poster + rozetler */}
        <div className="relative">
          <img
            src={movie.posterUrl}
            alt={movie.name}
            className="w-full aspect-[2/3] object-cover"
            onError={(e) => {
              e.target.src =
                'data:image/svg+xml,' +
                encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect width="300" height="450" fill="#1f2937"/><text x="150" y="225" text-anchor="middle" fill="#6b7280" font-size="16">Film Afisi</text></svg>'
                );
            }}
          />

          {/* Platform rozeti — sol üst köşe */}
          {movie.platformName && (
            <span
              className="absolute top-2 left-2 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-lg backdrop-blur-sm"
              style={{ backgroundColor: badgeColor + 'CC' }}
            >
              {movie.platformName}
            </span>
          )}

          {/* Çarka ekle / çıkar butonu — sağ üst köşe */}
          <button
            onClick={handleWheelToggle}
            title={inWheel ? 'Çarktan Çıkar' : 'Çarka Ekle'}
            className={`absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold shadow-lg backdrop-blur-sm transition-all cursor-pointer
              ${inWheel
                ? 'bg-indigo-600 text-white hover:bg-red-500'
                : 'bg-black/60 text-gray-300 hover:bg-indigo-600 hover:text-white'
              }`}
          >
            {inWheel ? '✓' : '+'}
          </button>
        </div>

        <div className="p-3">
          <h3 className="text-sm font-semibold text-white truncate">
            {movie.name}
          </h3>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-gray-400">{movie.year}</span>
            {movie.imdbRating && (
              <span className="text-xs text-yellow-400 font-medium">
                ★ {movie.imdbRating}
              </span>
            )}
          </div>
        </div>

      </div>
    </Link>
  );
}
