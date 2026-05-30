import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wheel } from 'react-custom-roulette';
import { useWheel } from '../context/WheelContext';

// Çark dilimleri için koyu temaya uyumlu renk paleti
const SLICE_COLORS = [
  '#4f46e5', // indigo-600
  '#7c3aed', // violet-600
  '#2563eb', // blue-600
  '#0891b2', // cyan-600
  '#059669', // emerald-600
  '#d97706', // amber-600
  '#dc2626', // red-600
  '#db2777', // pink-600
];

export default function WheelModal({ onClose }) {
  const { wheelMovies, removeFromWheel } = useWheel();
  const navigate = useNavigate();
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [winner, setWinner] = useState(null);

  const wheelData = wheelMovies.map((movie, i) => ({
    option: movie.name.length > 18 ? movie.name.substring(0, 16) + '…' : movie.name,
    style: {
      backgroundColor: SLICE_COLORS[i % SLICE_COLORS.length],
      textColor: '#ffffff',
    },
  }));

  const handleSpin = () => {
    if (mustSpin || wheelMovies.length < 2) return;
    const randomIndex = Math.floor(Math.random() * wheelMovies.length);
    setPrizeNumber(randomIndex);
    setWinner(null);
    setMustSpin(true);
  };

  const handleStopSpinning = () => {
    setMustSpin(false);
    setWinner(wheelMovies[prizeNumber]);
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

        {/* Başlık */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-800">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            🎡 Şans Çarkı
            <span className="text-sm font-normal text-gray-400">({wheelMovies.length}/8 film)</span>
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors text-xl leading-none cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 flex flex-col items-center gap-5">

          {/* Kazanan kartı */}
          {winner && (
            <div className="w-full bg-indigo-900/50 border border-indigo-500 rounded-xl p-4 flex flex-col gap-3">
              {/* Film bilgisi satırı */}
              <div className="flex items-center gap-4">
                {winner.posterUrl && (
                  <img
                    src={winner.posterUrl}
                    alt={winner.name}
                    className="w-16 h-24 object-cover rounded-lg shadow-lg shrink-0"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
                <div className="min-w-0">
                  <p className="text-xs text-indigo-300 font-semibold uppercase tracking-widest mb-1">
                    🎉 Bu gece bu filmi izle!
                  </p>
                  <p className="text-xl font-bold text-white leading-tight">{winner.name}</p>
                  {winner.imdbRating && (
                    <p className="text-yellow-400 text-sm mt-1">★ {winner.imdbRating}</p>
                  )}
                  {winner.platformName && (
                    <p className="text-gray-400 text-xs mt-1">📺 {winner.platformName}</p>
                  )}
                </div>
              </div>

              {/* Filme Git butonu */}
              <button
                onClick={() => {
                  onClose();
                  navigate(`/movie/${winner.id}`);
                }}
                className="w-full py-2.5 rounded-xl font-bold text-white text-sm transition-all cursor-pointer
                  bg-indigo-500 hover:bg-indigo-400 active:scale-95 flex items-center justify-center gap-2"
              >
                🎬 Filme Git
              </button>
            </div>
          )}

          {/* Çark */}
          {wheelMovies.length >= 2 ? (
            <Wheel
              mustStartSpinning={mustSpin}
              prizeNumber={prizeNumber}
              data={wheelData}
              onStopSpinning={handleStopSpinning}
              outerBorderColor="#374151"
              outerBorderWidth={4}
              innerBorderColor="#1f2937"
              innerBorderWidth={2}
              radiusLineColor="#374151"
              radiusLineWidth={2}
              fontSize={13}
              textDistance={65}
              spinDuration={0.8}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center text-gray-500 gap-2">
              <span className="text-4xl">🎡</span>
              <p className="text-sm">Çarkı döndürmek için en az <span className="text-white font-semibold">2 film</span> ekleyin.</p>
            </div>
          )}

          {/* Çevir butonu */}
          <button
            onClick={handleSpin}
            disabled={mustSpin || wheelMovies.length < 2}
            className="w-full py-3 rounded-xl font-bold text-white text-lg transition-all cursor-pointer
              bg-indigo-600 hover:bg-indigo-500 active:scale-95
              disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            {mustSpin ? '⏳ Çark dönüyor...' : '🎯 Çevir!'}
          </button>

          {/* Film listesi */}
          {wheelMovies.length > 0 && (
            <div className="w-full">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Çarktaki Filmler</p>
              <div className="flex flex-col gap-1.5">
                {wheelMovies.map((movie, i) => (
                  <div
                    key={movie.id}
                    className="flex items-center justify-between bg-gray-800 rounded-lg px-3 py-2 gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: SLICE_COLORS[i % SLICE_COLORS.length] }}
                      />
                      <span className="text-sm text-gray-200 truncate">{movie.name}</span>
                    </div>
                    <button
                      onClick={() => removeFromWheel(movie.id)}
                      className="text-gray-600 hover:text-red-400 transition-colors text-xs shrink-0 cursor-pointer"
                      title="Çıkar"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

