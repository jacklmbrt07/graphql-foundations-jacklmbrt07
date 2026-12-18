import MovieController from '../mvc/movies/Movie.controller'
import MovieResolver from '../mvc/movies/Movie.resolver'
import { MovieQuery } from '../mvc/movies/Movie.types'

const resolvers = {
  Query: {
    movies: async (
      root: null,
      args: { page: number; limit: number; query: MovieQuery }
    ) => {
      // get the query parameters
      const { page = 0, limit = 10, query = { title: '' } } = args

      // validate the query parameters
      if (page < 0 || limit < 0) {
        throw new Error('Invalid query parameters')
      }

      // delegate to the controller
      const movieList = await MovieController.getMovieList(query, page, limit)

      // return the movie list
      return movieList
    },
    movie: async (parent: null, { id }: { id: string }) => {
      return await MovieController.getMovieById(id)
    }
  },
  ...MovieResolver
}

export default resolvers
