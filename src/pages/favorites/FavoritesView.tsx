import { MovieCard } from '../../components/MovieCard/MovieCard';
import { useFavoritesViewModel } from './useFavoritesViewModel';

export function FavoritesView() {
  const vm = useFavoritesViewModel();

  return (
    <main className="page">
      <h1>Your favorites</h1>
      {vm.loading && <p role="status">Loading favorites…</p>}
      {vm.error && <p className="error" role="alert">{vm.error}</p>}
      {!vm.loading && !vm.error && vm.favorites.length === 0 && (
        <p>No favorites yet. Add movies from Home.</p>
      )}
      <section className="movie-grid">
        {vm.favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onRemove={vm.removeMovie}
          />
        ))}
      </section>
    </main>
  );
}
