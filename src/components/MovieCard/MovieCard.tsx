import { useState } from 'react';
import type { Movie } from '../../types/movie';

type Props = {
  movie: Movie;
  onFavorite?: (movie: Movie) => void;
  onRemove?: (movie: Movie) => void;
};

const placeholderPoster = 'https://placehold.co/300x450/334155/f8fafc?text=No+Poster';

export function MovieCard({ movie, onFavorite, onRemove }: Props) {
  const [posterError, setPosterError] = useState(false);
  const posterSrc = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : placeholderPoster;

  return (
    <article className="movie-card">
      {posterError ? (
        <div className="poster-fallback">No poster</div>
      ) : (
        <img
          src={posterSrc}
          alt={`${movie.Title} poster`}
          onError={() => setPosterError(true)}
        />
      )}
      <div className="movie-card__body">
        <h3>{movie.Title}</h3>
        <p>
          {movie.Year} · {movie.Type}
        </p>
        {onFavorite && (
          <button type="button" onClick={() => onFavorite(movie)}>
            Add favorite
          </button>
        )}
        {onRemove && (
          <button type="button" className="danger" onClick={() => onRemove(movie)}>
            Remove
          </button>
        )}
      </div>
    </article>
  );
}
