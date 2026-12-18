import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { PageContainer } from "../components/styled";
import movieApiClient from "../utils/apiClient";
import TrendingNow from "../components/TrendingNow";
import UpcomingMovies from "../components/UpcomingMovies";
import TopRated from "../components/TopRatedMovies";

export default function MainPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputParam = searchParams.get("search") || "Star Wars";
  const currentPageParam = Number(searchParams.get("page")) || 1;

  const [currentPage, setCurrentPage] = useState<number>(currentPageParam);
  const [searchText, setSearchText] = useState<string>(searchInputParam);

  const [movieList, setMovieList] = useState<Movie[]>([]);
  const [error, setFetchError] = useState<ApiError | null>();
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  async function getMovies(searchText: string, currentPage: number) {
    setLoading(true);

    try {
      const response = await movieApiClient.getMovieList(searchText, currentPage);
      if ("results" in response && Array.isArray(response.results)) {
        setMovieList(response.results);
        setTotalPages(response.total_pages);
        setFetchError(null);
        setSuggestions([]);
      } else {
        setFetchError({
          message: "An error ocurred while fetching the movies",
          isError: true,
        });
      }
    } catch {
      setFetchError({
        message: "An error ocurred while fetching the movies",
        isError: true,
      });
    }

    setLoading(false);
    setSearchParams({ search: searchText, page: currentPage.toString() });
  }

  const getSuggestions = useCallback(
    async function getSuggestions(text: string) {
      try {
        const response = await movieApiClient.getMovieList(text, 1);
        if ("results" in response && Array.isArray(response.results)) {
          setSuggestions(response.results.map((movie) => movie.title));
        } else {
          setSuggestions([]);
        }
      } catch {
        setSuggestions([]);
      }
    },
    [setSuggestions]
  );

  useEffect(() => {
    getMovies(searchText, currentPage);
  }, []);

  function onSearchButtonClick() {
    setSuggestions([]);
    setCurrentPage(1);
    getMovies(searchText, 1);
  }

  function onChangeSearchText(text: string) {
    if (text === "") {
      setSuggestions([]);
      setSearchText("");
    } else {
      setSearchText(text);
      getSuggestions(text);
    }
  }

  function onPageChange(page: number) {
    setCurrentPage(page);
    getMovies(searchText, page);
  }

  function onSuggestionClick(suggestion: string) {
    setSearchText(suggestion);
    setCurrentPage(1);
    getMovies(suggestion, 1);
  }

  return (
    <PageContainer>
      <SearchBar
        onSuggestionClick={onSuggestionClick}
        onChange={onChangeSearchText}
        value={searchText}
        onButtonClick={onSearchButtonClick}
        suggestions={suggestions}
        setSuggestions={setSuggestions}
      />
      <MovieList movieList={movieList} error={error} loading={loading} />
      <Pagination
        currentPage={currentPage}
        lastPage={totalPages}
        onPageChange={onPageChange}
      />
      <TrendingNow />
      <TopRated />
      <UpcomingMovies />
    </PageContainer>
  );
}
