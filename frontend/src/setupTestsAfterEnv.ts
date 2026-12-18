import apiClient from "./utils/apiClient";

// Some specs mock "../utils/movieApiClient" while components import apiClient.
// Spy the real client methods so those specs can still stub the network calls.
jest.spyOn(apiClient, "getMovieListNowPlaying");
jest.spyOn(apiClient, "getMovieListUpcoming");
jest.spyOn(apiClient, "getMovieListTopRated");
