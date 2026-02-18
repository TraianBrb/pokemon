import './App.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PokemonList from './components/PokemonList';
import PokemonDetail from './components/PokemonDetail';
import { PokemonProvider } from './contexts/PokemonContext';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PokemonProvider>
        <BrowserRouter>
          <div className="App">
            <main style={{ padding: 20 }}>
              <Routes>
                <Route path="/" element={<PokemonList />} />
                <Route path="/pokemons/:id" element={<PokemonDetail />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </PokemonProvider>
    </QueryClientProvider>
  );
}

export default App;
