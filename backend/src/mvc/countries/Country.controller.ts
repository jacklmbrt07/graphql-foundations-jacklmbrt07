import { In, Repository } from "typeorm";
import Country from "./Country.model";
import ApiDataSource from "../../database/ApiDataSource";
import Movie from "../movies/Movie.model";

class CountryController {
    private countryRepository: Repository<Country>;
    private movieRepository: Repository<Movie>;
    constructor(countryRepository: Repository<Country>, movieRepository: Repository<Movie>) {
        this.countryRepository = countryRepository;
        this.movieRepository = movieRepository;
    }
    async getCountryListByMovieId(movieId: string) {
        const movie = await this.movieRepository
            .createQueryBuilder('movie')
            .where('movie.id = :id', { id: movieId })
            .loadRelationIdAndMap('movie.productionCountries', 'movie.productionCountries')
            .getOne();

        const countryIds = movie?.productionCountries as unknown as string[] | undefined;
        if (!countryIds?.length) {
            return [];
        }

        return this.countryRepository.findBy({
            id: In(countryIds)
        });
    }
}

const countryRepository = ApiDataSource.getRepository(Country);
const movieRepository = ApiDataSource.getRepository(Movie);

const countryControllerInstance = new CountryController(countryRepository, movieRepository);

export default countryControllerInstance;
