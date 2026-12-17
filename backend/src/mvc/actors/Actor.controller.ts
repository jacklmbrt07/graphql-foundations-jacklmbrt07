import { In, Repository } from "typeorm";
import Actor from "./Actor.model";
import ApiDataSource from "../../database/ApiDataSource";
import Movie from "../movies/Movie.model";

class ActorController {
    private actorRepository: Repository<Actor>;
    private movieRepository: Repository<Movie>;
    constructor(actorRepository: Repository<Actor>, movieRepository: Repository<Movie>) {
        this.actorRepository = actorRepository;
        this.movieRepository = movieRepository;
    }
    async getActorListByMovieId(movieId: string) {
        const movie = await this.movieRepository
            .createQueryBuilder('movie')
            .where('movie.id = :id', { id: movieId })
            .loadRelationIdAndMap('movie.cast', 'movie.cast')
            .getOne();

        const actorIds = movie?.cast as unknown as string[] | undefined;
        if (!actorIds?.length) {
            return [];
        }

        return this.actorRepository.findBy({
            id: In(actorIds)
        });
    }
}

const actorRepository = ApiDataSource.getRepository(Actor);
const movieRepository = ApiDataSource.getRepository(Movie);

const actorControllerInstance = new ActorController(actorRepository, movieRepository);

export default actorControllerInstance;
