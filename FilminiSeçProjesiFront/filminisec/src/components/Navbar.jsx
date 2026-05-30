import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PLATFORMS, DEFAULT_PLATFORM_ID } from '../constants/platforms';
import { useFilter } from '../context/FilterContext';
import { useWheel } from '../context/WheelContext';
import PlatformLogo from './PlatformLogo';
import WheelModal from './WheelModal';

export default function Navbar() {
  const { selectedPlatformId, setSelectedPlatformId } = useFilter();
  const { wheelMovies } = useWheel();
  const [searchQuery, setSearchQuery] = useState('');
  const [wheelOpen, setWheelOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';

  // Logo tıklaması: her zaman Netflix (varsayılan platform) ile ana sayfaya dön
  const handleLogoClick = () => {
    setSelectedPlatformId(DEFAULT_PLATFORM_ID); // genre de sıfırlanır (FilterContext'teki handlePlatformChange)
    navigate('/');
  };

  // Platform ikonu tıklaması: platformu değiştir, ana sayfada değilsek ana sayfaya yönlendir
  const handlePlatformClick = (platformId) => {
    setSelectedPlatformId(platformId);
    if (!isHome) {
      navigate('/');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 gap-4">

        {/* Logo — tıklanınca Netflix ile ana sayfaya dön */}
        <h1
          onClick={handleLogoClick}
          className="text-xl font-bold text-white shrink-0 cursor-pointer select-none hover:opacity-80 transition-opacity"
          title="Ana Sayfaya Dön"
        >
          Filmini<span className="text-indigo-500">Seç</span>
        </h1>

        {/* Platform logoları */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1 min-w-0">
          {PLATFORMS.map((platform) => {
            const isActive = selectedPlatformId === platform.id;
            return (
              <button
                key={platform.id}
                onClick={() => handlePlatformClick(platform.id)}
                title={platform.name}
                className={`flex items-center justify-center px-3 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-gray-800 opacity-100'
                    : 'opacity-50 hover:opacity-80 hover:bg-gray-800/50'
                }`}
                style={isActive ? { boxShadow: `0 2px 0 ${platform.color}` } : undefined}
              >
                <PlatformLogo platformId={platform.id} className="h-5 w-auto" />
              </button>
            );
          })}
        </div>

        {/* Şans Çarkı butonu */}
        <button
          onClick={() => setWheelOpen(true)}
          title="Şans Çarkını Aç"
          className="relative flex items-center gap-1.5 shrink-0 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-sm font-semibold rounded-lg px-3 py-1.5 transition-all cursor-pointer shadow-md shadow-indigo-500/20"
        >
          <span className="text-base leading-none">🎡</span>
          <span className="hidden sm:inline">Şans Çarkı</span>
          {wheelMovies.length > 0 && (
            <span className="flex items-center justify-center w-4 h-4 bg-white text-indigo-600 text-[10px] font-bold rounded-full leading-none">
              {wheelMovies.length}
            </span>
          )}
        </button>

        {/* Arama çubuğu */}
        <form onSubmit={handleSearch} className="flex items-center shrink-0">
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Film ara..."
              className="w-44 sm:w-56 bg-gray-800 text-sm text-gray-200 placeholder-gray-500 rounded-lg pl-9 pr-3 py-1.5 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            />
            {/* Büyüteç ikonu */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </div>
        </form>

      </div>

      {/* Şans Çarkı Modalı */}
      {wheelOpen && <WheelModal onClose={() => setWheelOpen(false)} />}
    </nav>
  );
}
