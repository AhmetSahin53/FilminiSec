import { createContext, useContext, useState } from 'react';

const WheelContext = createContext(null);

const MAX_WHEEL_MOVIES = 8;

export function WheelProvider({ children }) {
  const [wheelMovies, setWheelMovies] = useState([]);

  const addToWheel = (movie) => {
    setWheelMovies((prev) => {
      if (prev.length >= MAX_WHEEL_MOVIES) return prev;          // Maksimum 8
      if (prev.some((m) => m.id === movie.id)) return prev;     // Zaten ekli
      return [...prev, movie];
    });
  };

  const removeFromWheel = (movieId) => {
    setWheelMovies((prev) => prev.filter((m) => m.id !== movieId));
  };

  const isInWheel = (movieId) => wheelMovies.some((m) => m.id === movieId);

  return (
    <WheelContext.Provider value={{ wheelMovies, addToWheel, removeFromWheel, isInWheel }}>
      {children}
    </WheelContext.Provider>
  );
}

export function useWheel() {
  const ctx = useContext(WheelContext);
  if (!ctx) throw new Error('useWheel, WheelProvider içinde kullanılmalıdır.');
  return ctx;
}

