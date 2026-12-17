// backend/src/mvc/movies/Movie.resolver.ts
import LanguageController from "../languages/Language.controller";
import ProductionCompanyController from "../companies/ProductionCompany.controller";
import CountryController from "../countries/Country.controller";
import MovieReviewController from "../movieReviews/MovieReview.controller";
import ActorController from "../actors/Actor.controller";
import Movie from "./Movie.model";

const MovieResolver = {
  Movie: {
    spokenLanguages: async (parent: Movie) => {
      // everytime someone asks for the spokenLanguages field on the Movie type, this resolver will be called
      return LanguageController.getLanguageListByMovieId(parent.id);
    },
    productionCompanies: async (parent: Movie) => {
      return ProductionCompanyController.getCompanyListByMovieId(parent.id);
    },
    productionCountries: async (parent: Movie) => {
      return CountryController.getCountryListByMovieId(parent.id);
    },
    reviews: async (parent: Movie) => {
      return MovieReviewController.getMovieReviewList(parent.id);
    },
    cast: async (parent: Movie) => {
      return ActorController.getActorListByMovieId(parent.id);
    },
  },
};

export default MovieResolver;