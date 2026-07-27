import { searchMovies } from '../../services/omdbMovieService';
import type { Movie } from '../../types/movie';

const seedTerms = [
  'Batman', 'Avengers', 'Harry Potter', 'Matrix',
  'Star Wars', 'Marvel', 'Disney', 'Spider Man',
  'Mission Impossible', 'Jurassic',
];

const fallbackMovies: Movie[] = [
  {
    imdbID: 'tt1375666',
    Title: 'Inception',
    Year: '2010',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
  },
  {
    imdbID: 'tt0468569',
    Title: 'The Dark Knight',
    Year: '2008',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  },
  {
    imdbID: 'tt0137523',
    Title: 'Fight Club',
    Year: '1999',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  },
  {
    imdbID: 'tt0109830',
    Title: 'Forrest Gump',
    Year: '1994',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
  },
  {
    imdbID: 'tt0110912',
    Title: 'Pulp Fiction',
    Year: '1994',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  },
  {
    imdbID: 'tt0120737',
    Title: 'The Lord of the Rings: The Fellowship of the Ring',
    Year: '2001',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
  },
  {
    imdbID: 'tt0133093',
    Title: 'The Matrix',
    Year: '1999',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  },
  {
    imdbID: 'tt0816692',
    Title: 'Interstellar',
    Year: '2014',
    Type: 'movie',
    Poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  },
];

const omdbConfigured = Boolean(
  import.meta.env.VITE_OMDB_API_KEY && import.meta.env.VITE_OMDB_API_URL,
);

function searchFallback(query: string): Movie[] {
  const lowerQuery = query.toLowerCase();
  return fallbackMovies.filter(
    (movie) =>
      movie.Title.toLowerCase().includes(lowerQuery) ||
      movie.Year.includes(query),
  );
}

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim();

  if (cleanedQuery.length < 2) {
    throw new Error('Search query must contain at least two characters.');
  }

  if (!omdbConfigured) {
    console.warn('OMDb API is not configured; using fallback search data.');
    return searchFallback(cleanedQuery);
  }

  return searchMovies(cleanedQuery);
}

export async function getInitialMovies(): Promise<Movie[]> {
  try {
    const selectedTerms = shuffle(seedTerms).slice(0, 5);
    const results = await Promise.all(selectedTerms.map(searchMovies));
    const uniqueMovies = new Map<string, Movie>();

    results.flat().forEach((movie) => uniqueMovies.set(movie.imdbID, movie));

    return shuffle([...uniqueMovies.values()]).slice(0, 20);
  } catch (error) {
    console.warn('OMDb API is unavailable; using fallback movies.', error);
    return shuffle(fallbackMovies).slice(0, 20);
  }
}
