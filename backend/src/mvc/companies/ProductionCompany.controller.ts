import { In, Repository } from "typeorm";
import ProductionCompany from "./ProductionCompany.model";
import ApiDataSource from "../../database/ApiDataSource";
import Movie from "../movies/Movie.model";

class ProductionCompanyController {
    private companyRepository: Repository<ProductionCompany>;
    private movieRepository: Repository<Movie>;
    constructor(companyRepository: Repository<ProductionCompany>, movieRepository: Repository<Movie>) {
        this.companyRepository = companyRepository;
        this.movieRepository = movieRepository;
    }
    async getCompanyListByMovieId(movieId: string) {
        const movie = await this.movieRepository
            .createQueryBuilder('movie')
            .where('movie.id = :id', { id: movieId })
            .loadRelationIdAndMap('movie.productionCompanies', 'movie.productionCompanies')
            .getOne();

        const companyIds = movie?.productionCompanies as unknown as number[] | undefined;
        if (!companyIds?.length) {
            return [];
        }

        return this.companyRepository.findBy({
            id: In(companyIds)
        });
    }
}

const companyRepository = ApiDataSource.getRepository(ProductionCompany);
const movieRepository = ApiDataSource.getRepository(Movie);

const companyControllerInstance = new ProductionCompanyController(companyRepository, movieRepository);

export default companyControllerInstance;
