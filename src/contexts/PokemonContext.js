import { createContext, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

const POKEMON_URL = 'https://pokeapi.co/api/v2/pokemon';

const PokemonContext = createContext({ 
  pokemons: [], 
  isLoading: false, 
  error: null,
  currentPage: 1,
  totalPages: 0,
  goToNextPage: () => {},
  goToPreviousPage: () => {},
  goToPage: () => {}
});

export function PokemonProvider({ children }) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const offset = (currentPage - 1) * pageSize;

  const { data, error, isLoading } = useQuery({
    queryKey: ['pokemons', currentPage],
    queryFn: async () => {
      const res = await fetch(`${POKEMON_URL}?limit=${pageSize}&offset=${offset}`);
      if (!res.ok) throw new Error('Failed to fetch pokemons');
      return res.json();
    },
  });

  const pokemons = data?.results ?? [];
  const totalCount = data?.count ?? 0;
  const totalPages = Math.ceil(totalCount / pageSize);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <PokemonContext.Provider value={{ 
      pokemons, 
      isLoading, 
      error,
      currentPage,
      totalPages,
      goToNextPage,
      goToPreviousPage,
      goToPage
    }}>
      {children}
    </PokemonContext.Provider>
  );
}

export default PokemonContext;
