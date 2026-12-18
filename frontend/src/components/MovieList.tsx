import React from "react";
import styled from "styled-components";
import MovieCard from "./MovieCard";
import { ErrorMessage } from "./styled";
import MovieCardSkeleton from "./MovieCardSkeleton";
import { ErrorLike } from "@apollo/client";

interface MovieListItem {
  id: string | number;
  title: string | null;
  overview?: string | null;
  posterPath?: string | null;
  poster_path?: string | null;
  releaseDate?: string | null;
  release_date?: string;
}

interface MovieListProps {
  movieList: MovieListItem[];
  error?: ErrorLike | ApiError | null;
  loading?: boolean;
}

const movieCardSkeletonList = Array.from({ length: 20 }, (_, i) => i + 1);

function MovieList({ movieList, error, loading }: MovieListProps) {
  if (loading) {
    return (
      <MovieListContainer>
        <MovieCardListWrapper role="list" data-testid="movie-list">
          {movieCardSkeletonList.map((key: number) => (
            <MovieCardSkeleton key={key} />
          ))}
        </MovieCardListWrapper>
      </MovieListContainer>
    );
  }

  if (error) {
    return (
      <MovieListContainer>
        <ErrorMessage data-testid="movie-list-error">{error.message}</ErrorMessage>
      </MovieListContainer>
    );
  }

  return (
    <MovieListContainer>
      {
        <MovieCardListWrapper role="list" data-testid="movie-list">
          {movieList &&
            movieList.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
        </MovieCardListWrapper>
      }
    </MovieListContainer>
  );
}

export default React.memo(MovieList);

const MovieCardListWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin: 0 auto;

  @media (max-width: var(--breakpoint-lg)) {
    flex-direction: row;
  }

  @media (max-width: var(--breakpoint-md)) {
    flex-direction: row;
  }

  @media (max-width: var(--breakpoint-sm)) {
    flex-direction: column;
  }
`;

const MovieListContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
