import { getFavorites, removeFavorite } from '../../services/firebaseService';
import type { Movie } from '../../types/movie';

export const loadFavorites = (uid: string) => getFavorites(uid);
export const deleteFavorite = (uid: string, movie: Movie) => removeFavorite(uid, movie.imdbID);
