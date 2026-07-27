import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { addFavorite } from '../../services/firebaseService';
import type { Movie } from '../../types/movie';
import { getInitialMovies, getMovies } from './HomeModel';

export function useHomeViewModel() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const loadInitialMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      setNotice(null);
      setQuery('');
      setMovies(await getInitialMovies());
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not load movies.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError(null);
      setNotice(null);
      setMovies(await getMovies(query));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not search movies.');
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async (movie: Movie) => {
    if (!user) {
      navigate('/auth');
      return;
    }
    try {
      await addFavorite(user.uid, movie);
      setNotice(`${movie.Title} was saved to your favorites.`);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save favorite.');
    }
  };

  useEffect(() => {
    void loadInitialMovies();
  }, []);

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    notice,
    handleSearch,
    handleFavorite,
    loadInitialMovies,
  };
}
