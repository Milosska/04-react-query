import css from "./MovieGrid.module.css";
import { MOVIE_IMG_BASE_URL } from "@services/movieService";
import type { Movie } from "@shared-types/movie";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const MovieGrid = ({ movies, onSelect }: MovieGridProps) => {
  return (
    <ul className={css.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <div className={css.card}>
            <img
              className={css.image}
              src={`${MOVIE_IMG_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
              loading="lazy"
              onClick={() => onSelect(movie)}
            />
            <h2 className={css.title}>{movie.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default MovieGrid;
