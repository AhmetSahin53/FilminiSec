import { useState } from 'react';
import { useWheel } from '../context/WheelContext';
import WheelModal from './WheelModal';

export default function WheelFAB() {
  const { wheelMovies } = useWheel();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setOpen(true)}
        title="Şans Çarkını Aç"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold rounded-full shadow-lg shadow-indigo-500/30 transition-all cursor-pointer px-4 py-3"
      >
        <span className="text-xl leading-none">🎡</span>
        <span className="text-sm">Şans Çarkı</span>
        {wheelMovies.length > 0 && (
          <span className="flex items-center justify-center w-5 h-5 bg-white text-indigo-600 text-xs font-bold rounded-full leading-none">
            {wheelMovies.length}
          </span>
        )}
      </button>

      {/* Modal */}
      {open && <WheelModal onClose={() => setOpen(false)} />}
    </>
  );
}

