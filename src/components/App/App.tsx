import { useState, useEffect } from "react";
import type { ComponentType } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";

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

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

const App = () => {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["movies", query, currentPage],
    queryFn: () => fetchMovies(query, currentPage),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (data && data?.results.length === 0) {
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
    setCurrentPage(1);
  };

  const onMovieSelect = (movie: Movie): void => {
    setIsModalOpen(true);
    setCurrentMovie(movie);
  };

  const closeModal = (): void => setIsModalOpen(false);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={onSearchFormSubmit} />
      {data?.total_pages && data.total_pages > 1 && (
        <ReactPaginate
          pageCount={data?.total_pages || 0}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setCurrentPage(selected + 1)}
          forcePage={currentPage - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {data && data?.results?.length > 0 && (
        <MovieGrid movies={data?.results} onSelect={onMovieSelect} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage error={error} />}
      {isModalOpen && <MovieModal movie={currentMovie} onClose={closeModal} />}
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
