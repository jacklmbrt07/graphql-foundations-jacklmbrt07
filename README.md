# Action Item: Fullstack GraphQL 🔥

In this `Action Item`, you will:

- 🧠 Add GraphQL as a data layer to our service
- 🔧 Set up a GraphQL Client in our movie app
- 🎬 Implement the full movie query in our GraphQL Server
- 🔍 Implement search and pagination in GraphQL
- 🚀 Use `dataloaders` to avoid scalability issues with `GraphQL`

![action-item-graphql](examples/setup/action_item_cover.png)

---

## Challenges:

## 1. FullStack GraphQL Setup

1. [ ] 🟢 **EASY** Setup `Apollo Server` and the Playground
2. [ ] 🟢 **EASY** Setup `Apollo Client` in the `frontend` application

## 2. Migration of the Movie App to GraphQL

3. [ ] 🟡 **MEDIUM** Define our `GraphQL Schema` and write our first resolvers on the backend
4. [ ] 🔴 **HARD** Replace the `REST` calls with a `GraphQL` query in the Frontend
5. [ ] 🟡 **MEDIUM** Adding pagination to our movie query
6. [ ] 🟡 **MEDIUM** Adding search to our movie query

## 3. Advanced GraphQL -> Optional

7. [ ] 🔴 **HARD** Use data-loaders to solve the `n+1 problem`

---

#### Application Architecture

Keep in mind the `application structure` at all times:

![app-architecture](examples/setup/compose_cluster.png)

---

## 0. Setup

<details closed>
<summary>CLICK ME! - SETUP: Read me first!</summary>

### 0. 🚧 SETUP - READ ME FIRST! 🚧

You will need `Docker` to run both the tests and the app so make sure you have it running on your machine.

1. Install `Docker`

- [Follow this link to install Docker](https://docs.docker.com/get-docker/)

2. Setup the `Movies` db by importing some real movies from the TMDB API

2.1 [Obtain a `TMDB API Key` here](https://developer.themoviedb.org/docs/getting-started)

2.2 Create a new `.env.development.local` file in the `backend` folder and copy the content from `backend/.env.example` in it:

```bash
cd backend
cp .env.example .env.development.local
```

And in `backend/.env.development.local`:

```diff
# database connection - match docker-compose.yml values
DB_PORT=5432
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=theSeniorDev
DB_NAME=movie_api_db

# TMDB API credentials
TMDB_API_URL=https://api.themoviedb.org/3
+TMDB_API_KEY=YOUR_TMDB_API_KEY
```

2.3 Create a new `.env` file in the `folder` folder and copy the content from `frontend/.env.example` in it:

```bash
cd frontend
cp .env.example .env
```

And in `frontend/.env`:

```diff
+API_KEY=YOUR_TMDB_API_KEY
```

3. Run the `stack` using `Docker` by running this in the root folder:

```bash
docker-compose up
```

3.1 Run the movie import script to fetch the movies from the `TMDB` API:

```bash
cd backend
npm install
npm run import:movie:list
```

4. Check that the `backend` and `frontend` apps are running:

- `backend` app: [http://localhost:4000/docs](http://localhost:4000/docs)
- `frontend` app: [http://localhost:3000](http://localhost:3000)

You should see the `frontend` app with a list of movies and the `backend` app with the `Swagger` documentation.

### Useful guides:

- **🖥️ [VIDEO Walkthrough - Application SETUP](https://www.loom.com/share/57f85981b0d2424da933022a8615646c?sid=3b5622c7-d353-451d-ad51-120ea583bf35)**

</details>

---

## 1. FullStack GraphQL Setup

<details closed>
<summary>1. Setup Apollo Server and the Playground</summary>
    
### Setup Apollo Server and the Playground

1. Install `@apollo/server` in the backend app

```bash
cd backend
npm install @apollo/server graphql
```

2. Setup the `ApolloServer`:

2.1 Import the dependencies in `backend/src/createServer.ts` and setup the server:

```diff
// backend/src/createServer.ts
import helmet from 'helmet'
import hpp from 'hpp'
import swaggerUi from 'swagger-ui-express'
import actuator from 'express-actuator';
import actuator from 'express-actuator'
+import http from 'http'

+// GraphQL
+import { ApolloServer } from '@apollo/server'
+import { expressMiddleware } from '@apollo/server/express4'
import typeDefs from './graphql/schema'
import resolvers from './graphql/resolvers'

...

async function createServer(config: ServerConfig): Promise<ApplicationServer> {
    // 1. Create an Express application
    const app = express()

+   // 1.1 Create a plain HTTP server
+   const httpServer = http.createServer(app)


    // 3.1 Security Middlewares
-   app.use(helmet()) // Disables as it interfers with Apollo Playground
-   app.use(limiter) // Disable it as it will block introspection requests

    ...


    // 4. Add Requests Handlers
    movieRouter.use('/:movieId/reviews', movieReviewRouter)
    app.use('/api/movies', movieRouter) // URL versioned API

+   // 5. Adding GraphQL Server
+   // 5.1 Create an Apollo Server
+   const server = new ApolloServer({
+       typeDefs,
+       resolvers
+    })

+    // 5.2 Start the Apollo Server
+    await server.start()

+   // 5.3 Apply the Apollo Server to the Express application
+   app.use('/', expressMiddleware(server))

    return {
-       app, // Return the Express application
+       app: httpServer, // Return the Express application
        dbClient: dataSourceInstance // Return the database client
    }
```

2.2 Update the `types` and the application start in `backend/src/index.ts`:

```diff
// backend/src/index.ts
import createServer from './createServer'
import config from './config'
import { ApplicationServer } from './types'
import logger from './services/LoggingService'

createServer(config).then((appSever: ApplicationServer) => {
    // HTTPS server was ommited for simplicity
    appSever.app.listen(config.port, () => {
        logger.info(`REST API Server is running at: http://localhost:${config.port}/`)
        logger.info(`REST API Docs: http://localhost:${config.port}/docs`)
+       logger.info(`GraphQL running at: http://localhost:${config.port}/graphql`)
    })
})
```

And in `backend/src/types.ts`:

```diff
-import { Application } from 'express'
+import {Server} from 'http'
import { DataSource } from 'typeorm'

...

export interface ApplicationServer {
-   app: Application
+   app: Server
    dbClient: DataSource
}
```

3. Add a basic `schema` and `resolvers`:

3.1 Create a `graphql` folder inside `backend/src`

3.2 Create a new file `backend/src/graphql/schema.ts` and define a very simple schema:

```typescript
// A schema is a collection of type definitions (hence "typeDefs")
// that together define the "shape" of queries that are executed against
// your data.
const typeDefs = `#graphql
  # Comments in GraphQL strings (such as this one) start with the hash (#) symbol.
  type Query {
    hello: String
  }
`;

export default typeDefs;
```

3.3 Create a new file `backend/src/graphql/resolvers.ts` and define a very simple `resolver` function:

```typescript
const resolvers = {
  Query: {
    hello: () => "Hello world!",
  },
};

export default resolvers;
```

4. Test the `GraphQL Server`. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql`) and query the `GraphQL Server` using the `Playground`:

![query-response-example](examples/gq_setup_backend/query-response.png)

### Solution 👀

- **🖥️ [1. Video Solution: Setting Up the GraphQL Server](https://www.loom.com/share/134d103b39604a688ab4e23d9d6151f3?sid=e9f73184-7daa-4755-a419-72beefb5edd3)**
- **🧪 Solution Code: `git checkout feature/apollo-server-setup`**

</details>

---

<details closed>
<summary> 2. Setup Apollo Client in the frontend application</summary>

### GraphQL Client Setup

We will now set up the `GraphQL` client in the server, so we can consume our `GraphQL API` in our movies app. You can try and follow the instructions in the [official documentation](https://www.apollographql.com/docs/react/get-started) or the ones below.

#### 1. Install the `GraphQL Apollo Client`

```bash
cd frontend
npm install @apollo/client graphql
```

#### 2. Setup the `GraphQL Client` and the `Provider`

In `frontend/src/index.ts`:

```diff
import React from "react";
import ReactDOM from "react-dom/client";
+import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";

import App from "./App";
import GlobalStyle from "./globalStyles";
import "./styles.css";
import "./assets/poppins.css";

const container = document.getElementById("root");

+const client = new ApolloClient({
+  uri: "http://localhost:4000/graphql",
+  cache: new InMemoryCache(),
+});

if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <>
      <GlobalStyle />
+      <ApolloProvider client={client}>
        <App />
+      </ApolloProvider>
    </>
  );
}
```

#### 3. Setup a `test` page and make our first query

3.1 Create a new component in the `frontend/src/views` folder called `TestPage.tsx`:

```typescript
// frontend/src/views/TestPage.tsx
import { useQuery, gql } from "@apollo/client";

const HELLO_QUERY = gql`
  query helloQuery {
    hello
  }
`;

export default function TestPage() {
  const { loading, error, data } = useQuery(HELLO_QUERY);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  return (
    <div>
      <h1>My Lovely Test Page</h1>
      <p>Data: {data.hello}</p>
    </div>
  );
}
```

> Note: Check the above code carefully and try and understand how we made the query. Most of it is abstracted by the `Apollo Client`. Remeber, under the hood, is just a `POST` request that sends over the query content.

3.2 Setup the new component in `frontend/src/App.tsx`:

```diff
// redux
import { store } from "./store/redux/store";
import TestPage from "./views/TestPage";

export default function App() {
            ....
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/movie/:id" element={<LoadableMoviePage />}></Route>
+             <Route path="/test" element={<TestPage />}></Route>
            </Routes>
            <ScrollToTop />
          </Router>
```

3.3 Go to `http//:localhost:3000/test` and check that the query works:

You should see something like this:
![query-data](examples/gq_setup_frontend/query_data.png)

Make sure you find the `graphql` request in the network, it should look something like this:
![graphql-request](examples/gq_setup_frontend/graphql-request.png)

The Frontend should now be able to consume the `GraphQL` API:
![graphql-full-stack-setup](examples/gq_server_client/gq_server_client.png)

### Solution 👀

- **🖥️ [1. Video Solution: Setting Up the GraphQL Client](https://www.loom.com/share/52c3edc1d29a48819db8c5cf32be841b?sid=9a484048-37e9-463f-ad82-b8f4533c513d)**
- **🧪 Solution Code: `git checkout feature/apollo-client-setup`**

</details>

---

## 2. Migration of the Movie App to GraphQL

<details closed>
<summary> 3. Define our GraphQL Schema and write our first resolvers on the backend</summary>

### 1. Write GraphQL Types For Our Entities

We will now proceed to add the `GraphQL` types for our `Movie` and `Review` entities. We will also add the `Query` types for our `movies` and `movie` queries.

1.1 Inside the `backend/scr/mcv/movies` folder, create a new file called `Movie.schema.graphql` and define the `Movie` type:

```graphql
type Movie {
  id: ID!
  title: String
  overview: String
  tagline: String
  runtime: Int
  releaseDate: String
  revenue: Float
  posterPath: String
  tmdbId: Int
  spokenLanguages: [Language]
  productionCompanies: [ProductionCompany]
  productionCountries: [Country]
  reviews: [MovieReview]
  cast: [Actor]
  createdAt: String
  updatedAt: String
}
```

As you can see this `GraphQL` type, depends on other types like `Language`, `ProductionCompany`, `Country`, `MovieReview` and `Actor`. We will define those types in the next steps.

1.2 Create a new file called `MovieReview.schema.graphql` in `backend/src/mvc/movieRewivews` and define the `MovieReview` type:

```graphql
type MovieReview {
  id: ID!
  authorName: String
  content: String
  rating: Int!
  movie: Movie
}
```

1.3 Create a new file called `Language.schema.graphql` in `backend/src/mvc/languages` and define the `Language` type:

```graphql
type Language {
  id: ID!
  name: String
  iso6391: String
  englishName: String
}
```

1.4 Create a new file called `ProductionCompany.schema.graphql` in `backend/src/mvc/companies` and define the `ProductionCompany` type:

```graphql
type ProductionCompany {
  id: ID!
  name: String
  logoPath: String
  originCountry: String
  movies: [Movie]
}
```

1.5 Create a new file called `Country.schema.graphql` in `backend/src/mvc/countries` and define the `Country` type:

```graphql
type Country {
  id: ID!
  name: String
  iso31661: String
}
```

1.6 Create a new file called `Actor.schema.graphql` in `backend/src/mvc/actors` and define the `Actor` type:

```graphql
type Actor {
  id: ID!
  firstName: String
  lastName: String
  birthDate: String
  createdAt: String
  updatedAt: String
}
```

1.7 Finally, create a new file called `Query.graphql` in `backend/src/graphql` and define the `Query` type:

```graphql
type Query {
  movies: [Movie]
  movie(id: ID!): Movie
}
```

The `Query` type will allow us to query for `movies` and `movie` by `id`. The Next step is to setup the loading of these `GraphQL` types in our `Apollo Server`.

### 2. Setup the `schema` loaders

After defining the `GraphQL` types, we need to load them into our `Apollo Server`. We will use the `@graphql-tools` packages to load the `GraphQL` types into our `Apollo Server`. First, install the `@graphql-tools` package:

```bash
npm install @graphql-tools/load @graphql-tools/schema @graphql-tools/graphql-file-loader
```

And, replace the `backend/src/graphql/schema.ts` with the following code:

```typescript
import path from "path";
import { loadSchemaSync } from "@graphql-tools/load";
import { addResolversToSchema } from "@graphql-tools/schema";
import { GraphQLFileLoader } from "@graphql-tools/graphql-file-loader";

import resolvers from "./resolvers";

const schema = loadSchemaSync(path.join(__dirname, "../.."), {
  // Load the schema from the file system
  loaders: [new GraphQLFileLoader()],
});

const schemaWithResolvers = addResolversToSchema({
  // Add the resolvers to the schema
  schema,
  resolvers,
});

export default schemaWithResolvers; // Export the schema with resolvers
```

We are almost there! Finally, we need to add resolvers for our `movies` and `movie` queries.

### 3. Add resolvers for our `movies` and `movie` query

`Resolver` functions are the functions that will be executed by the `GraphQL Server` whenever a specific field is requested. A resolver function takes four arguments:

- `parent`: The result of the previous/parent resolver
- `args`: The arguments passed to the field in the query(if there were any)
- `context`: A custom object that is passed to every resolver and holds important information like the currently logged-in user, or access to the database
- `info`: Information about the execution state of the query which should only be used in advanced cases

See the [official resolver documentation](https://www.apollographql.com/docs/apollo-server/data/resolvers) for more information.

We will add the resolvers for our `movies` and `movie` queries in the `backend/src/graphql/resolvers.ts` file:

#### 3.1 Add a resolver for the `movies` query:

```typescript
import MovieController from "../mvc/movies/Movie.controller";

const resolvers = {
  Query: {
    movies: async () => {
      const movieList = await MovieController.getMovieList(
        {
          title: "",
        },
        0,
        10000
      );
      return movieList.data;
    },
  },
};

export default resolvers;
```

You can now test the `GraphQL` queries in the `Playground`:

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for the `movies` in the `Playground`:

```graphql
query {
  movies {
    id
    title
    overview
    tagline
    runtime
    releaseDate
    revenue
    posterPath
    tmdbId
}
```

3. You should see a list of movies in the `Playground`:
   ![movies-query](examples/gq_full_movie_query/movies_query_plain.png)

#### 3.1 Add a resolver for the `movie` query:

This will allow the `GraphQL API` consumers to be able to get a single movie by its `id`. In the `backend/src/graphql/resolvers.ts` file, add a resolver for the `movie` query:

```diff
import MovieController from "../mvc/movies/Movie.controller";

const resolvers = {
    Query: {
        movies: async () => {
            const movieList = await MovieController.getMovieList({
                title: ''
            }, 0, 10000);
            return movieList.data;
        },
+        movie: async (parent: null, {id}: {id:string}) => {
+            return await MovieController.getMovieById(id);
+        },
    },
};

export default resolvers;
```

Test the `GraphQL` query for a single movie in the `Playground`:

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for a single `movie` in the `Playground`:

```graphql
query {
  movie(id: "ADD-A-MOVIE-ID-HERE-FROM-THE-MOVIES-QUERY") {
    id
    title
    overview
    tagline
    runtime
    releaseDate
    revenue
    posterPath
    tmdbId
  }
}
```

3. You should see a single movie in the `Playground`:
   ![single-movie](examples/gq_full_movie_query/get_single_movie_query.png)

### 4. Extend the `Movie` resolvers to include the spokenLanguages field:

We will now extend the `Movie` resolvers to include the `spokenLanguages` field. This will allow the `GraphQL` API consumers to be able to get the `spokenLanguages` for a single movie by its `id`. In the `backend/src/mvc/movies` folder, create a new file called `Movie.resolver.ts` and add the following code:

```typescript
// backend/src/mvc/movies/Movie.resolver.ts
import LanguageController from "../languages/Language.controller";
import Movie from "./Movie.model";

const MovieResolver = {
  Movie: {
    spokenLanguages: async (parent: Movie) => {
      // everytime some asks for the spokenLanguages field on the Movie type, this resolver will be called
      return LanguageController.getLanguageListByMovieId(parent.id);
    },
  },
};

export default MovieResolver;
```

Test the `GraphQL` query for a single movie in the `Playground`:

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for a single `movie` in the `Playground`:

```graphql
query {
  movies {
    id
    title
    tagline
    overview
    releaseDate
    spokenLanguages {
      id
      name
      iso6391
      englishName
    }
  }
}
```

3. You should see a single movie in the `Playground`:
   ![movies-with-languages](examples/gq_full_movie_query/nested_graphql.png)

> Note: you can also query the `spokenLanguages` field for a single movie. Try it out by yourself!

### Bonus: You can also add resolvers for the `productionCompanies`, `productionCountries`, `reviews` and `cast` fields in the `Movie` type.

> Note: make sure you understand the `GraphQL` types and the `resolvers` before moving on to the next step.

### Solution 👀

- **🖥️ [1. Video Solution: Defining our GraphQL Schema and Resolvers](https://www.loom.com/share/4afd01f0050a464d8b8eb74a4b4df97c?sid=e26808b6-796d-4589-89ec-9d2f2b1b205c)**
- **🧪 Solution Code: `git checkout feature/add-full-movie-schema`**

</details>

---

<details closed>
<summary> 4. Replace the REST calls with a GraphQL query in the Frontend</summary>

### Replace the `REST` calls with a `GraphQL` query in the Frontend

Now that we can fetch movies in our `GraphQL` API, we will replace the `REST` calls in our `frontend` application with the `GraphQL` query.

In `frontend/src/views/MainPage.tsx`, we define our `GraphQL` query using the `useQuery` hook from `@apollo/client`:

```diff
import TrendingNow from "../components/TrendingNow";
import UpcomingMovies from "../components/UpcomingMovies";
import TopRated from "../components/TopRatedMovies";
+import { gql, useQuery } from "@apollo/client";

+const GET_MOVIES = gql`
+  query GetMovies {
+    movies {
+      id
+      title
+      posterPath
+      releaseDate
+      title
+      overview
+    }
+  }
+`;

export default function MainPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(currentPageParam);
  const [searchText, setSearchText] = useState<string>(searchInputParam);

- const [movieList, setMovieList] = useState<Movie[]>([]);
- const [error, setFetchError] = useState<ApiError | null>();
- const [loading, setLoading] = useState<boolean>(true);
+ const { loading, error, data, refetch } = useQuery(GET_MOVIES);

  const [totalPages, setTotalPages] = useState<number>(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);

-  async function getMovies(searchText:string, currentPage:number) {
-    // Set loading to true before the request starts
-    setLoading(true);

-    // Fetch the movies from the api
-    const response = await movieApiClient.getMovieList(searchText, currentPage);
-    if ("message" in response) {
-      setFetchError({
-        message: "An error ocurred while fetching the movies",
-        isError: true,
-      });
-    } else {
-      setMovieList(response.results);
-      setTotalPages(response.total_pages);
-      setSuggestions([]);
-    }
-    // Set loading to false after the request is finished
-    setLoading(false);

-    // Update the url with the new search params
-    setSearchParams({ search: searchText, page: currentPage.toString() });
-  }
```

And use the `refetch` function as a replacement for the `getMovies` function.

See the final version of our `MainPage` component below:

<details closed>
<summary> 👉 MainPage.tsx</summary>

```typescript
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
import { gql, useQuery } from "@apollo/client";

const GET_MOVIES = gql`
  query GetMovies {
    movies {
      id
      title
      posterPath
      releaseDate
      title
      overview
    }
  }
`;

export default function MainPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputParam = searchParams.get("search") || "Star Wars";
  const currentPageParam = Number(searchParams.get("page")) || 1;

  const [currentPage, setCurrentPage] = useState<number>(currentPageParam);
  const [searchText, setSearchText] = useState<string>(searchInputParam);

  const [totalPages, setTotalPages] = useState<number>(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const { loading, error, data, refetch } = useQuery(GET_MOVIES);

  // get suggestions from the api
  const getSuggestions = useCallback(
    async function getSuggestions(text: string) {
      const response = await movieApiClient.getMovieList(text, 1);
      // missing error and loading state
      if (!("message" in response)) {
        setSuggestions(response.results.map((movie) => movie.title));
      }
    },
    [setSuggestions]
  );

  // Fetch the movies when the component mounts
  useEffect(() => {
    refetch();
  }, []);

  function onSearchButtonClick() {
    setSuggestions([]);
    setCurrentPage(1);
    refetch();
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
    refetch();
  }

  function onSuggestionClick(suggestion: string) {
    setSearchText(suggestion);
    setCurrentPage(1);
    refetch();
  }
  console.log(data);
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
      <MovieList movieList={data?.movies} error={error} loading={loading} />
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
```

</details>

Because we are following GraphQl naming conventions, some of the fields in the `Movie` type are named differently from the `REST` API. For example, the `releaseDate` field in the `REST` API is called `release_date` in the `GraphQL` API. We will make some tweaks to the `MovieCard` component to handle this. Try to make it work yourself and if you get stuck, check the solution video and code below.

To summarize the changes, we need to:

1. Change the Movie type, by adding the `posterPath` field to the `Movie` type in the `frontend/src/global.d.ts` file:

```diff
type Movie = {
  adult: boolean;
  original_title: string;
  poster_path: string;
+ posterPath?: string;
  id: number;
  release_date: string;
  title: string;
  overview: string;
  backdrop_path: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
  video: boolean;
  vote_average: number;
  vote_count: number;
};
```

2. In `MovieList.tsx`, we will also make some changes to handle the `GraphQL` error:

````diff
interface MovieListProps {
  movieList: Movie[];
+ error?: ApolloError | null;
  loading?: boolean;
}```

3) In `frontend/src/utils/MovieApiClient.ts` make the `relativeUrl` argument optional:
```diff
-  buildMoviePosterUrl(relativeUrl?: string, size: ImageSize = ImageSize.small): string {
+  buildMoviePosterUrl(relativeUrl?: string, size: ImageSize = ImageSize.small): string {
    if (!relativeUrl) return placeholder;
    const apiImgSizes = {
      micro: "w92",
````

4. Finally, in `frontend/src/components/MovieCard.tsx`:

```diff
import React, { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import chroma from "chroma-js";

import { RootState } from "../store/redux/store";
import { useSelector } from "react-redux";
import movieApiClient from "../utils/apiClient";
import settings from "../settings";
import { ImageSize } from "../utils/MovieApiClient";
import { formatDate } from "../utils/formatDate";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const theme = useSelector((state: RootState) => state.themeReducer.theme);
  const [shortPlot, setShortPlot] = useState(movie.overview);

  return (
    <MovieCardContainer
      data-testid={`movie-card-container-${movie.id}`}
      $backgroundColor={theme.background}
      $borderColor={theme.background_secondary}
      to={`/movie/${movie.id}`}
    >
      <img
        height="238"
        width="154"
        src={movieApiClient.buildMoviePosterUrl(
+         movie.posterPath,
          ImageSize.small
        )}
      ></img>
      <MovieCardSummary>
        <MovieTitle
          $color={theme.foreground}
          data-testid={`movie-card-title-${movie.id}`}
        >
          {movie.title}
        </MovieTitle>
        <ReleaseDate $color={theme.foreground}>
          Release Date: {formatDate(movie.release_date)}
        </ReleaseDate>
        <MoviePlot $color={theme.foreground}>Plot: {shortPlot}</MoviePlot>
      </MovieCardSummary>
    </MovieCardContainer>
  );
}
```

Finally, you should see a list of movies that come from our backend through our `GraphQL` API.

### Bonus: You can also add a `GraphQL` query for a single movie in the `MoviePage` component.

> Note: the current query does not have pagination or search capabilities. We will add those in the next steps.

### Solution 👀

- **🖥️ [1. Video Solution: Replacing the REST calls with a GraphQL query](https://www.loom.com/share/17773c9e88144387a52b9553d3526028?sid=159faed2-7df6-4f4f-9dc1-253e97bdc7b6)**
- **🧪 Solution Code: `git checkout feat/replace-movie-query-homepage`**

</details>

---

<details closed>
<summary> 5. Adding pagination to our Graphql API</summary>

### Adding pagination to our Graphql

To make the pagination work in the `MainPage` component, we need to first implement that capability in our `GraphQL API` and implement the pagination in the frontend using the `useQuery` hook.

#### 1. Add pagination to the `movies` query

In the `backend/src/graphql/Query.graphql` file, add the `Pagination` type and the `movies` query with the `pagination` argument:

```diff
type Query{
-   movies: [Movie]
+   movies(page: Int, limit: Int): PaginatedMovieList
    movie(id: ID!): Movie
}

type PaginatedMovieList{
    data: [Movie]
    page: Int
    limit: Int
    lastPage: Int
}
```

We followed the convention from the MovieController, where the `page` and `limit` arguments are used to paginate the movies to make the integration easier.

#### 2. Add the `page` and `limit` arguments to the `movies` query in the `backend/src/graphql/resolvers.ts` file:

```diff
// backend/src/graphql/resolvers.ts
const resolvers = {
    Query: {
-       movies: async () => {
+       movies: async (root:null, args: {page:number, limit:number}) => {
+           // get the query parameters
+           const {page = 0, limit = 10} = args;
+
+           // validate the query parameters
+           if (page < 0 || limit < 0) {
+               throw new Error('Invalid query parameters');
+           }

+            // delegate to the controller
+            const movieList = await MovieController.getMovieList({
+                title: ''
+            return movieList.data;
+            }, page, limit);

-           // return the movie list
-           return movieList;
        },
```

You can test the new query in the `Playground`:

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for the `movies` in the `Playground`

The result should look something like this:
![movies-paginated-query](examples/gq_pagination/paginated_results_examples.png)

#### 3. Extend the frontend `MainPage` component to handle the pagination. In `frontend/src/views/MainPage.tsx`, add the `page` and `limit` arguments to the `GET_MOVIES` query:

```typescript
const GET_MOVIES = gql`
  query GetMovies($page: Int, $limit: Int) {
    movies(page: $page, limit: $limit) {
      data {
        id
        title
        posterPath
        releaseDate
        title
        overview
      }
      lastPage
    }
  }
`;
```

And modify the `useQuery` hook to include the `page` and `limit` arguments:

```typescript
// frontend/src/views/MainPage.tsx

  ...
  const { loading, error, data, refetch } = useQuery(GET_MOVIES, {
    variables: { page: currentPage, limit: 10 },
  }); // Add the page and limit variables to the query
  ...
```

Finally, update the `jsx` part of the component to match the new data structure:

```diff
// frontend/src/views/MainPage.tsx
  return (
    <PageContainer>
      <SearchBar onSuggestionClick={onSuggestionClick} onChange={onChangeSearchText} value={searchText} onButtonClick={onSearchButtonClick} suggestions={suggestions} setSuggestions={setSuggestions}/>
-     <MovieList movieList={data?.movies} error={error} loading={loading}/>
+     <MovieList movieList={data?.movies.data} error={error} loading={loading}/>
      <Pagination
        currentPage={currentPage}
-       lastPage={totalPages}
+       lastPage={data?.movies.lastPage}
        onPageChange={onPageChange}
      />
      <TrendingNow />
```

And that's it! You should now be able to paginate the movies in the `MainPage` component.

You can test it by going to [http://localhost:3000](http://localhost:3000) and clicking on the `Next` and `Previous` buttons in the `Pagination` component.

### Solution 👀

- **🖥️ [1. Video Solution: Adding pagination to our Graphql API](https://www.loom.com/share/561b6f0ed9674e598775da05f1aaefa5?sid=3ebf3b9b-5997-40a1-bb09-5602e7af7e16)**
- **🧪 Solution Code: `git checkout feat/add-pagination-to-graphql`**

</details>

---

<details closed>
<summary> 6. Adding search to our movie query</summary>

### Adding search capabilities to our GraphQL API

We will now add search capabilities to our `GraphQL` API. This will allow the `GraphQL` API consumers to be able to search for movies by their `title`. We will then update our `MainPage` component to handle the search capabilities.

#### 1. Add the `search` argument to the `movies` query

In the `backend/src/graphql/Query.graphql` file, add the `search` argument to the `movies` query:

```diff
type Query{
-   movies(page: Int, limit: Int): PaginatedMovieList
+   movies(query: MovieListInput, page: Int, limit: Int): PaginatedMovieList
    movie(id: ID!): Movie
}

+input MovieListInput{
+    title: String
+}
```

#### 2. Update the `movies` query in the `backend/src/graphql/resolvers.ts` file to include the `query` argument. Our final resolver will look like this:

```typescript
import MovieController from "../mvc/movies/Movie.controller";
import MovieResolver from "../mvc/movies/Movie.resolver";
import { MovieQuery } from "../mvc/movies/Movie.types";

const resolvers = {
  Query: {
    movies: async (
      root: null,
      args: { page: number; limit: number; query: MovieQuery }
    ) => {
      // get the query parameters
      const { page = 0, limit = 10, query = { title: "" } } = args;

      // validate the query parameters
      if (page < 0 || limit < 0) {
        throw new Error("Invalid query parameters");
      }

      // delegate to the controller
      const movieList = await MovieController.getMovieList(query, page, limit);

      // return the movie list
      return movieList;
    },
    movie: async (parent: null, { id }: { id: string }) => {
      return await MovieController.getMovieById(id);
    },
  },
  ...MovieResolver,
};

export default resolvers;
```

You can test the new query in the `Playground`:

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for the `movies` in the `Playground`

The result should look something like this:
![movies-search-query](examples/gq_search/serach_implementation.png)

#### 3. Finally, extend the frontend `MainPage` component to handle the search capabilities. In `frontend/src/views/MainPage.tsx`, add the `query` argument to the `GET_MOVIES` query:

```typescript
const GET_MOVIES = gql`
  query GetMovies($page: Int, $limit: Int, $query: MovieListInput) {
    movies(query: $query, page: $page, limit: $limit) {
      data {
        id
        title
        posterPath
        releaseDate
        title
        overview
      }
      lastPage
    }
  }
`;
```

And in our `useQuery` hook, add the `query` argument:

```diff
  const { loading, error, data, refetch } = useQuery(GET_MOVIES, {
-    variables: { page: currentPage, limit: 10 },
+    variables: { page: currentPage, limit: 10, query: { title: searchText }}
  });
```

And to make sure we see the results:

1. Set the initial value of `page` to 0 everywhere
2. Set the initial value of `searchText` to an empty string

In `frontend/src/views/MainPage.tsx`:

```diff
-  const searchInputParam = searchParams.get("search") || "Star Wars";
-  const currentPageParam = Number(searchParams.get("page")) || 1;
+  const searchInputParam = searchParams.get("search") || "";
+  const currentPageParam = Number(searchParams.get("page")) || 0;


function onSearchButtonClick() {
   setSuggestions([]);
-  setCurrentPage(1);
+  setCurrentPage(0); // do this everywhere we set the page to 0
   refetch();
}
```

You can then test the search capabilities by going to [http://localhost:3000](http://localhost:3000) and searching for a movie in the `SearchBar` component. Make sure you try querying for a movie that you know is in the database.

### Solution 👀

- **🖥️ [1. Video Solution: Adding search to our movie query](https://www.loom.com/share/340fc9a172194421b2cdf9b959adbe66?sid=0e4a3c10-0140-45c6-ac19-9c3f55c9aa08)**
- **🧪 Solution Code: `git checkout feat/add-search-to-graphql`**

> Note: the search bug was fixed by using the `ILike` operator instead of the `Like` operator in the `MovieController`. In the version of the Action Item you are using, the bug should not be present.

> Note: you can modify the codebase to make the pagination start at page 1 instead of 0 if you want to. It is a common practice to start at page 1.

</details>

---

## 3. Advanced GraphQL

<details closed>
<summary> 7. Use data loaders to solve the 1 n+1 problem</summary>

### Use `data loaders` to solve the n+1 problem

The `n+1` problem is a common problem in `GraphQL` and `ORM` systems. It happens when you have a list of items and you need to fetch a related item(1) for each item in the list(of length `n`). This leads to a large number of queries being executed, which can slow down the application and put pressure on downstream systems, in our case, the `database`. We will use the `dataloaders` package to solve this problem.

### Steps:

1. Install the `dataloader` package
2. Create a new `dataloader` for the `spokenLanguages` field in the `Movie` type
3. Create a `context` object in the `Apollo Server` that will hold the `dataloader`
4. Use the `dataloader` in the `Movie` resolver to batch the spoken languages query

> Note: we will have to make some slight changes to our movie controller to make the `dataloader` work. You can check the solution video and code for the changes.

You can test the `n+1` problem by going to [http://localhost:4000/graphql](http://localhost:4000/graphql) and querying for the `movies` with the spokenLanguages field in the `Playground`. You should see a large number of `SQL` queries in the `docker` logs. Our `GraphQL` query:

```graphql
query GetMovies($page: Int, $limit: Int, $query: MovieListQueryInput) {
  movies(page: $page, limit: $limit, query: $query) {
    page
    lastPage
    data {
      createdAt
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
  }
}
```

And the `variables`:

```json
{
  "page": 0,
  "limit": 1000
}
```

In `Docker Desktop`, you should see a large number of `SQL` queries being executed in the logs of the `backend` container:
![n_language_queries.png](examples/gq_dataloader/n_language_queries.png)

### Detailed instructions

#### 1. Install the `dataloader` package

```bash
npm install dataloader
```

#### 2. Create a new `dataloader` for the `spokenLanguages` field in the `Movie` type

In the `backend/src/mvc/languages` folder, create a new file called `Language.dataloader.ts` and add the following code:

```typescript
import DataLoader from "dataloader";
import { In, Repository } from "typeorm";

import Language from "./Language.model";

export default function createLanguageLoader(
  langRepository: Repository<Language>
) {
  // 2. Create a DataLoader instance
  return new DataLoader((ids: readonly string[]) => {
    // 3. Fethc movie by ids in batches
    return langRepository.findBy({
      id: In(ids),
    });
  });
}
```

#### 3. Create a `context` object in the `Apollo Server` that will hold the `dataloader`

In the `backend/src/graphql/context.ts` file, add the `dataloader` to the `context` object:

```typescript
import ApiDataSource from "../database/ApiDataSource";
import Language from "../mvc/languages/Language.model";
import createLanguageLoader from "../mvc/languages/Language.dataloader";
import { GraphQAppContext } from "../types";

export default async function createGraphQLContext(): Promise<GraphQAppContext> {
  const langRepository = ApiDataSource.getRepository(Language);
  return {
    dataLoaders: {
      languageLoader: createLanguageLoader(langRepository),
    },
  };
}
```

And add a type for the `context` object in `backend/src/types.ts`:

```typescript
export interface GraphQAppContext extends BaseContext {
  dataLoaders: {
    languageLoader: Dataloader<string, Language>;
  };
}
```

Finally, update the `Apollo Server` to use the `context` object, In the `backend/src/createServer.ts` file:

````diff
```diff
    app.use('/', expressMiddleware(server, {
+       context: createGraphQLContext,
    }))
````

#### 4. Use the `dataloader` in the `Movie` resolver to batch the spoken languages query

We will first need to make sure that the `root` type has the `language_ids` field. The data for the `language_ids` field will be fetched from the `MovieController` and will be used to batch the `spokenLanguages` query. To do that, we create a new type, called `MovieWithRelationIds` in the `backend/src/mvc/movies/Movie.types.ts` file:

```typescript
export interface MovieWithRelationIds extends Movie {
  spoken_languages_ids: string[];
}
```

And we update our controller query to include the `spoken_languages_ids` field. Our `.getMovieList` method will look like this:

```typescript
    async getMovieList(query: MovieQuery = {title: ''}, page = 0, limit = 10): Promise<Pagination<MovieWithRelationIds>> {
        const [movieList, totalMovies] = await this.movieRepository
            .createQueryBuilder('movie')
            .where('movie.title ILIKE :title', { title: `%${query.title}%` })
            .orderBy('movie.createdAt', 'ASC')
            .loadRelationIdAndMap('movie.spokenLanguagesIds', 'movie.spokenLanguages') // loads up the spoken_languages_ids field
            .skip(page * limit)
            .take(limit)
            .getManyAndCount();

        return {
            data: movieList as MovieWithRelationIds[],
            limit,
            page,
            lastPage: Math.floor(totalMovies / limit)
        };
    }
```

Finally, we can update our `Movie` resolver to use the `dataloader` to batch the `spokenLanguages` query. In the `backend/src/mvc/movies/Movie.resolver.ts` file, add the following code:

```typescript
import LanguageController from "../languages/Language.controller";
import Movie from "./Movie.model";
import { GraphQAppContext } from "../../types";
import { MovieWithRelationIds } from "./Movie.types";

const MovieResolver = {
  Movie: {
    spokenLanguages: async (
      parent: MovieWithRelationIds,
      args: {},
      context: GraphQAppContext
    ) => {
      const languageLoader = context.dataLoaders.languageLoader;

      // batch load the languages
      return languageLoader.loadMany(parent.spokenLanguagesIds);
    },
  },
};

export default MovieResolver;
```

#### 5. Test the `dataloader` in the `Playground`

1. Go to [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Query for the `movies` in the `Playground` and include the `spokenLanguages` field
3. Check the `SQL` logs to see if the `dataloader` is batching the `spokenLanguages` query in the `docker` logs

You should see something like this in the `docker` logs:
![logs_with_data_loader](examples/gq_dataloader/batched_language_query.png)

### Solution 👀

- **🖥️ [1. Video Solution: Use `data loaders` to solve the 1 n+1 problem](https://www.loom.com/share/dd508db055dc4695941920ef0c7f5af9?sid=7870d53a-22ba-4758-b684-dbe2a54acd6e)**
- **🧪 Solution Code: `git checkout feature/graphql-scalability-data-loaders`**

</details>

---

### Getting Help

If you have issues with the Action Item, you can ask for help in the [Community](https://community.theseniordev.com/) or in the [Weekly ](https://calendar.google.com/calendar/u/0?cid=Y19kbGVoajU1Z2prNXZmYmdoYmxtdDRvN3JyNEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t)Q&As.

### Made with :orange_heart: in Berlin by @theSeniorDev
