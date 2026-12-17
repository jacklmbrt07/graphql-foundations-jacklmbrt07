import MovieApiClient from "./MovieApiClient";

describe("ApiClient", () => {
  let apiClient: MovieApiClient;

  const mockApiUrl = "https://api.example.com";
  const mockApiKey = "testapikey";
  const mockMovieId = "123";
  const mockData = { data: "some data" };

  beforeAll(() => {
    fetchMock.enableMocks();
    apiClient = new MovieApiClient(mockApiUrl, mockApiKey);
  });

  beforeEach(() => {
    fetchMock.resetMocks();
  });

  test("getMovieDetail fetches movie details correctly", async () => {
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    const data = await apiClient.getMovieDetail(mockMovieId);

    expect(fetchMock).toHaveBeenCalledWith(
      `${mockApiUrl}/movie/${mockMovieId}?api_key=${mockApiKey}`
    );
    expect(data).toEqual(mockData);
  });

  test("getMovieList fetches movies based on search text correctly", async () => {
    // Arrange
    const searchText = "star wars";
    const currentPage = 1;
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieList(searchText, currentPage);

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieReviewList fetches movie reviews correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieReviewList(mockMovieId);

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieListNowPlaying fetches now playing movies correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieListNowPlaying();

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieSimilar fetches similar movies correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieSimilar(mockMovieId);

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieListTopRated fetches top rated movies correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieListTopRated();

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieListUpcoming fetches upcoming movies correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieListUpcoming();

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieImages fetches movie images correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieImages(mockMovieId);

    // Assert
    expect(data).toEqual(mockData);
  });

  test("getMovieCredits fetches movie credits correctly", async () => {
    // Arrange
    fetchMock.mockResponseOnce(JSON.stringify(mockData));

    // Act
    const data = await apiClient.getMovieCredits(mockMovieId);

    // Assert
    expect(data).toEqual(mockData);
  });
});
