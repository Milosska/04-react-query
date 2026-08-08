import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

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
  const [query, setQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["movies", query],
    queryFn: () => fetchMovies(query),
    enabled: query !== "",
  });

  useEffect(() => {
    if (data && data.length === 0) {
      toast.error("No movies found for your request.");
    }
  }, [data]);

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

  return (
    <div className={css.app}>
      <SearchBar onSubmit={onSearchFormSubmit} />
      {data && data.length > 0 && (
        <MovieGrid movies={data} onSelect={onMovieSelect} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage error={error} />}
      {isModalOpen && <MovieModal movie={currentMovie} onClose={closeModal} />}
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
