import MovieController from '../mvc/movies/Movie.controller'

const resolvers = {
  Query: {
    movies: async (root: null, args: { page: number; limit: number }) => {
      // get the query parameters
      const { page = 0, limit = 10 } = args

      // validate the query parameters
      if (page < 0 || limit < 0) {
        throw new Error('Invalid query parameters')
      }

      // delegate to the controller
      const movieList = await MovieController.getMovieList(
        { title: '' },
        page,
        limit
      )

      // return the movie list
      return movieList
    },
    movie: async (parent: null, { id }: { id: string }) => {
      return await MovieController.getMovieById(id)
    }
  }
}

export default resolvers
