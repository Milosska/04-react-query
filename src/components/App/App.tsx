import { useState, useEffect } from "react";

// styles
import css from "./App.module.css";

//components
import SearchBar from "@components/SearchBar";
import MovieGrid from "@components/MovieGrid";
import Loader from "@components/Loader";
import ErrorMessage from "@components/ErrorMessage";
import MovieModal from "@components/MovieModal";

// services
import { fetchMovies } from "@services/movieService";

// types
import type { Movie } from "@shared-types/movie";

// external libs
import toast, { Toaster } from "react-hot-toast";

const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  const handleMoviesSearch = async (
    query: string,
  ): Promise<Movie[] | undefined> => {
    try {
      setIsLoading(true);
      setIsError(false);
      setMovies([]);
      const fetchedMovies = await fetchMovies(query);

      if (fetchedMovies && fetchedMovies.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }

      setMovies(fetchedMovies);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const onSearchFormSubmit = (formData: FormData): void => {
    const currentQuery = formData.get("query") as string;

    if (!currentQuery.trim()) {
      toast.error("Please enter your search query.");
      return;
    }

    setQuery(currentQuery);
  };

  const onMovieSelect = (movie: Movie): void => {
    setIsModalOpen(true);
    setCurrentMovie(movie);
  };

  const closeModal = (): void => setIsModalOpen(false);

  useEffect(() => {
    if (!query) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleMoviesSearch(query);
  }, [query]);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={onSearchFormSubmit} />
      {movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={onMovieSelect} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {isModalOpen && <MovieModal movie={currentMovie} onClose={closeModal} />}
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
