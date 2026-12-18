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
import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

type MovieSummary = {
  id: string;
  title: string | null;
  posterPath: string | null;
  releaseDate: string | null;
  overview: string | null;
  spokenLanguages: Array<{ englishName: string | null }> | null;
};

type GetMoviesData = {
  movies: {
    data: Array<MovieSummary | null> | null;
    lastPage: number | null;
  } | null;
};

type GetMoviesVariables = {
  page?: number;
  limit?: number;
  query?: {
    title?: string;
  };
};

const GET_MOVIES: TypedDocumentNode<GetMoviesData, GetMoviesVariables> = gql`
  query GetMovies($page: Int, $limit: Int, $query: MovieListInput) {
    movies(query: $query, page: $page, limit: $limit) {
      data {
        id
        title
        posterPath
        releaseDate
        title
        overview
        spokenLanguages {
          englishName
        }
      }
      lastPage
    }
  }
`;

export default function MainPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputParam = searchParams.get("search") || "";
  const currentPageParam = Number(searchParams.get("page")) || 0;

  const [currentPage, setCurrentPage] = useState<number>(currentPageParam);
  const [searchText, setSearchText] = useState<string>(searchInputParam);

  const { loading, error, data, refetch } = useQuery(GET_MOVIES, {
    variables: { page: currentPage, limit: 10, query: { title: searchText }},
  }); // Add the page and limit variables to the query
  const [totalPages, setTotalPages] = useState<number>(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  // get suggestions from the api
  const getSuggestions = useCallback(
    async function getSuggestions(text: string) {
      const response = await movieApiClient.getMovieList(text, 1);
      // TMDB error payloads use status_message, not message, and have no results.
      if ("results" in response && Array.isArray(response.results)) {
        setSuggestions(response.results.map((movie) => movie.title));
      } else {
        setSuggestions([]);
      }
    },
    [setSuggestions]
  );
  

  // Fetch the movies when the component mounts
  useEffect(() => {
    refetch()
  }, []);

  
  function onSearchButtonClick() {
    setSuggestions([]);
    setCurrentPage(1);
    refetch()
  }

  function onChangeSearchText(text: string) {
    if(text === "") {
      setSuggestions([]);
      setSearchText("");
    }else{
      setSearchText(text);
      getSuggestions(text);
    }
  }

  function onPageChange(page: number) {
    setCurrentPage(page);
    refetch()
  }

  function onSuggestionClick(suggestion: string) {
    setSearchText(suggestion);
    setCurrentPage(1);
    refetch()
  }

  return (
    <PageContainer>
      <SearchBar onSuggestionClick={onSuggestionClick} onChange={onChangeSearchText} value={searchText} onButtonClick={onSearchButtonClick} suggestions={suggestions} setSuggestions={setSuggestions}/>
      <MovieList
        movieList={(data?.movies?.data ?? []).filter(
          (movie): movie is MovieSummary => movie != null
        )}
        error={error}
        loading={loading}
      />
      <Pagination
        currentPage={currentPage}
        lastPage={data?.movies?.lastPage ?? 1}
        onPageChange={onPageChange}
      />
      <TrendingNow />
      <TopRated />
      <UpcomingMovies/>
    </PageContainer>
  );
}