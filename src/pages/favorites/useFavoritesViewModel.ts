import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Movie } from '../../types/movie';
import { deleteFavorite, loadFavorites } from './FavoritesModel';

export function useFavoritesViewModel() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMovies = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError(null);
      setFavorites(await loadFavorites(user.uid));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not load favorites.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const removeMovie = async (movie: Movie) => {
    if (!user) return;
    try {
      await deleteFavorite(user.uid, movie);
      setFavorites((current) => current.filter((item) => item.imdbID !== movie.imdbID));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not remove favorite.');
    }
  };

  useEffect(() => {
    void loadMovies();
  }, [loadMovies]);

  return { favorites, loading, error, removeMovie };
}
