import { In, Repository } from "typeorm";
import Language from "./Language.model";
import ApiDataSource from "../../database/ApiDataSource";
import Movie from "../movies/Movie.model";



class LanguageController {
    private languageRepository: Repository<Language>;
    private movieRepository: Repository<Movie>;
    constructor(languageRepository: Repository<Language>, movieRepository: Repository<Movie>) {
        this.languageRepository = languageRepository;
        this.movieRepository = movieRepository;
    }
    async getLanguageListByMovieId(movieId: string) {
        const movie = await this.movieRepository
            .createQueryBuilder('movie')
            .where('movie.id = :id', { id: movieId })
            .loadRelationIdAndMap('movie.spokenLanguages', 'movie.spokenLanguages')
            .getOne();

        if(movie){
            const languageList = await this.languageRepository.findBy({
                id: In(movie?.spokenLanguages)
            });
            return languageList;
        }

       
        return []
    }
}

const languageRepository = ApiDataSource.getRepository(Language);
const movieRepository = ApiDataSource.getRepository(Movie);

const lngControllerInstance = new LanguageController(languageRepository, movieRepository);

export default lngControllerInstance;

