// backend/src/mvc/movies/Movie.resolver.ts
import LanguageController from '../languages/Language.controller'
import ProductionCompanyController from '../companies/ProductionCompany.controller'
import CountryController from '../countries/Country.controller'
import MovieReviewController from '../movieReviews/MovieReview.controller'
import ActorController from '../actors/Actor.controller'
import Movie from './Movie.model'
import { MovieWithRelationIds } from './Movie.types'
import { GraphQAppContext } from '../../types'

const MovieResolver = {
  Movie: {
    spokenLanguages: async (
      parent: MovieWithRelationIds,
      args: Record<string, never>,
      context: GraphQAppContext
    ) => {
      const languageLoader = context.dataLoaders.languageLoader

      // batch load the languages
      return languageLoader.loadMany(parent.spokenLanguagesIds)
    },
    productionCompanies: async (parent: Movie) => {
      return ProductionCompanyController.getCompanyListByMovieId(parent.id)
    },
    productionCountries: async (parent: Movie) => {
      return CountryController.getCountryListByMovieId(parent.id)
    },
    reviews: async (parent: Movie) => {
      return MovieReviewController.getMovieReviewList(parent.id)
    },
    cast: async (parent: Movie) => {
      return ActorController.getActorListByMovieId(parent.id)
    }
  }
}

export default MovieResolver
