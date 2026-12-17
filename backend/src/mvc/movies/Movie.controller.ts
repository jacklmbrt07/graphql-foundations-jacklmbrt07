import Joi from 'joi'
import { ILike, Like, Repository } from 'typeorm'

import { ControllerError, Pagination } from '../../types'
import {
    MovieCreateInputSchema,
    MovieUpdateInputSchema
} from './Movie.validators'

import Movie from './Movie.model'
import ApiDataSource from '../../database/ApiDataSource'
import logger from '../../services/LoggingService'
import { MovieQuery } from './Movie.types'

class MovieController{
    private movieRepository: Repository<Movie>; // law of least privilege

    constructor(movieRepository: Repository<Movie>) {
        this.movieRepository = movieRepository;
    }
    async getMovieList(query: MovieQuery = {}, page = 0, limit = 10): Promise<Pagination<Movie>> {
        const [movieList, totalMovies] = await this.movieRepository.findAndCount({
            skip: page * limit,
            take: limit,
            order: {
                createdAt: 'ASC'
            },
            where: {
                title: ILike(`%${query.title}%`)
            }
        });

        return {
            data: movieList,
            limit,
            page,
            lastPage: Math.floor(totalMovies / limit)
        };
    }

    async getMovieById(movieId: string): Promise<Movie | null> {
        return this.movieRepository.findOneBy({ id: movieId })
    }
    
    async getMovieWithReviews(movieId: string, page = 0, limit = 0): Promise<Movie | null> {
        return await this.movieRepository.findOne({
            where: { id: movieId },
            relations: { reviews: true }
        })
    }
    async deleteMovieById(id: string): Promise<true | ControllerError> {
        try {
            await this.movieRepository.delete(id)
            return true
        } catch (error) {
            return {
                error_id: 'DELETE_MOVIE',
                message: 'An internal error has occurred.'
            }
        }
    }
    async createMovie(
        movieCreateData: Partial<Movie>
    ): Promise<Movie | Joi.ValidationError | ControllerError> {
        const result = MovieCreateInputSchema.validate(movieCreateData)
        if (result.error) {
            return result.error
        } else {
            try {
                const newMovie = await this.movieRepository.save(movieCreateData)

                return newMovie
            } catch (error) {
                logger.error(error)
                return {
                    error_id: 'CREATE_MOVIE',
                    message: 'An internal error has occurred.'
                }
            }
        }
    }
    async updateMovieById(
        movieId: string,
        movieUpdateData: Partial<Movie> // TODO: make a DTO for this
    ): Promise<Movie | Joi.ValidationError | ControllerError | null> {
        const result = MovieUpdateInputSchema.validate(movieUpdateData)
        if (result.error) {
            return result.error
        } else {
            try {
                const movie = await this.movieRepository.findOneBy({ id: movieId })

                if (!movie) {
                    return {
                        error_id: 'UPDATE_MOVIE_NOT_FOUND',
                        message: 'An internal error has occurred.'
                    }
                }

                await this.movieRepository.update(movieId, movieUpdateData)

                const updatedMovie = await this.movieRepository.findOneBy({
                    id: movieId
                })

                return updatedMovie
            } catch (error) {
                logger.error(error)
                return {
                    error_id: 'UPDATE_MOVIE_INTERNAL_ERROR',
                    message: 'An internal error has occurred.'
                }
            }
        }
    }
}

const movieRepository = ApiDataSource.getRepository(Movie)


export default new MovieController(movieRepository)