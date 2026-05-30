import { siNetflix, siMubi } from 'simple-icons';
import { SiPrimevideo } from 'react-icons/si';

function SimpleIcon({ icon, className, overrideColor }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={overrideColor ?? `#${icon.hex}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={icon.title}
    >
      <path d={icon.path} />
    </svg>
  );
}

export default function PlatformLogo({ platformId, className = 'h-6 w-auto' }) {
  // Netflix — simple-icons
  if (platformId === 8)
    return <SimpleIcon icon={siNetflix} className={className} />;

  // Prime Video — react-icons
  if (platformId === 119)
    return (
      <SiPrimevideo
        style={{ color: '#00A8E1', height: '2rem', width: 'auto', display: 'block' }}
      />
    );

  // Disney+ — orijinal logo dosyası
  if (platformId === 337)
    return (
      <img src="/logos/disney-plus.png" alt="Disney+" className={className} />
    );

  // BluTV / HBO Max — orijinal logo dosyası
  if (platformId === 341)
    return (
      <img src="/logos/blutv.jpg" alt="BluTV" className={className} />
    );

  // MUBI — simple-icons (siyah, beyaz override + etiket)
  if (platformId === 11)
    return (
      <span className="flex items-center gap-1.5">
        <SimpleIcon icon={siMubi} className={className} overrideColor="#FFFFFF" />
        <span className="text-white font-bold text-sm tracking-widest">MUBI</span>
      </span>
    );

  // Gain — orijinal logo dosyası
  if (platformId === 307)
    return (
      <img src="/logos/gain.png" alt="Gain" className={className} />
    );

  return null;
}
