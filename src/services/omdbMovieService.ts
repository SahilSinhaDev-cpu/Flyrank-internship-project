import type { Movie, OmdbSearchResponse } from '../types/movie';

const apiUrl = import.meta.env.VITE_OMDB_API_URL;
const apiKey = import.meta.env.VITE_OMDB_API_KEY;

export async function searchMovies(query: string): Promise<Movie[]> {
  if (!apiUrl || !apiKey) {
    throw new Error('Movie API is not configured. Check your .env file.');
  }

  const url = `${apiUrl}?apikey=${apiKey}&s=${encodeURIComponent(query)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Movie service is unavailable. Please try again.');
  }

  const data: OmdbSearchResponse = await response.json();

  if (data.Response === 'False') {
    throw new Error(data.Error ?? 'No movies found.');
  }

  return data.Search ?? [];
}
