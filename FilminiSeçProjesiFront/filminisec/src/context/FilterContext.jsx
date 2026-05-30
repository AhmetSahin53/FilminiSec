import { createContext, useContext, useState, useCallback } from 'react';
import { DEFAULT_PLATFORM_ID } from '../constants/platforms';

const FilterContext = createContext();

export function FilterProvider({ children }) {
  const [selectedPlatformId, setSelectedPlatformId] = useState(DEFAULT_PLATFORM_ID);
  const [selectedGenreId, setSelectedGenreId] = useState(null);

  const handlePlatformChange = useCallback((platformId) => {
    setSelectedPlatformId(platformId);
    setSelectedGenreId(null);
  }, []);

  return (
    <FilterContext.Provider
      value={{
        selectedPlatformId,
        selectedGenreId,
        setSelectedPlatformId: handlePlatformChange,
        setSelectedGenreId,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}
