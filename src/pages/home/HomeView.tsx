import { MovieCard } from '../../components/MovieCard/MovieCard';
import { useHomeViewModel } from './useHomeViewModel';

export function HomeView() {
  const vm = useHomeViewModel();

  return (
    <main className="page">
      <section className="hero">
        <h1>Discover movies</h1>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void vm.handleSearch();
          }}
        >
          <input
            value={vm.query}
            onChange={(event) => vm.setQuery(event.target.value)}
            placeholder="Search movies"
            aria-label="Search movies"
          />
          <button disabled={vm.loading} type="submit">
            Search
          </button>
        </form>
      </section>

      {vm.loading && <p role="status">Loading movies…</p>}
      {vm.error && <p className="error" role="alert">{vm.error}</p>}
      {vm.notice && <p className="notice">{vm.notice}</p>}

      {!vm.loading && !vm.error && (
        <section className="movie-grid">
          {vm.movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavorite={vm.handleFavorite}
            />
          ))}
        </section>
      )}
    </main>
  );
}
