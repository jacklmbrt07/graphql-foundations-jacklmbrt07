import MovieController from '../mvc/movies/Movie.controller'
import MovieResolver from '../mvc/movies/Movie.resolver'

const resolvers = {
    Query: {
        movies: async () => {
            const movieList = await MovieController.getMovieList(
                {
                    title: ''
                },
                0,
                10000
            )
            return movieList.data
        },
        movie: async (parent: null, { id }: { id: string }) => {
            return await MovieController.getMovieById(id)
        }
    },
    ...MovieResolver
}

export default resolvers
