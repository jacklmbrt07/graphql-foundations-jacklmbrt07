import Joi from 'joi'
import { ControllerError } from '../../types'
import {
    MovieReviewCreateInputSchema,
    MovieReviewUpdateInputSchema
} from './MovieReview.validators'
import MovieReviewModel from './MovieReview.model'
import MovieModel from '../movies/Movie.model'
import MovieController from '../movies/Movie.controller'
import { Repository } from 'typeorm'
import MovieReview from './MovieReview.model'
import ApiDataSource from '../../database/ApiDataSource'
import logger from '../../services/LoggingService'

class MovieReviewController{
    private movieReviewRepository: Repository<MovieReviewModel>; // law of least privilege
    private movieRepository: Repository<MovieModel>; // law of least privilege

    constructor(movieReviewRepository: Repository<MovieReview>, movieRepository: Repository<MovieModel>) {
        this.movieReviewRepository = movieReviewRepository;
        this.movieRepository = movieRepository;
    }
    
    async getMovieReviewList(movieId: string): Promise<MovieReviewModel[]> {
        const movie = await movieRepository.findOneBy({
            id: movieId,
        })
        return movie ? movie.reviews : [];
    }
    
    async getMovieReviewById(
        reviewId: string
    ): Promise<MovieReviewModel | null> {
        return this.movieReviewRepository.findOneBy({ id: reviewId })
    }

    async deleteMovieReviewById(
        reviewId: string
    ): Promise<true | ControllerError> {
        try {
            await this.movieReviewRepository.delete(reviewId)
            return true
        } catch (error) {
            return {
                error_id: 'DELETE_MOVIE_REVIEW',
                message: 'An internal error has occurred.'
            }
        }
    }

    async createMovieReview(
        movieId: string,
        movieReviewCreateData: Partial<MovieReviewModel>
    ): Promise<MovieReviewModel | Joi.ValidationError | ControllerError> {
        const result = MovieReviewCreateInputSchema.validate(
            movieReviewCreateData
        )
        if (result.error) {
            return result.error
        } else {
            try {
                const newMovieReview = (await this.movieReviewRepository.create(
                    movieReviewCreateData
                )) as MovieReviewModel

                // get the movie with the reviews
                const movie = await this.movieRepository.findOne({
                    where: { id: movieId },
                    relations: ['reviews'] // load the reviews also
                })

                if (movie) {
                    await this.movieReviewRepository.save(newMovieReview)

                    movie.reviews = [
                        ...movie.reviews,
                        newMovieReview
                    ] as MovieReviewModel[]

                    // saving the movie review
                    await this.movieRepository.save(movie)

                    // returning the moview review
                    return newMovieReview
                } else {
                    return {
                        error_id: 'MOVIE_NOT_FOUND',
                        message: 'An internal error has occurred.'
                    }
                }
            } catch (error) {
                logger.error(error)
                return {
                    error_id: 'CREATE_MOVIE_REVIEW',
                    message: 'An internal error has occurred.'
                }
            }
        }
    }

    async updateMovieReviewById(
        reviewId: string,
        movieUpdateData: Partial<MovieReviewModel>
    ): Promise<
        MovieReviewModel | Joi.ValidationError | ControllerError | null
    > {
        const result = MovieReviewUpdateInputSchema.validate(movieUpdateData)
        if (result.error) {
            return result.error
        } else {
            try {
                const movie = await this.movieReviewRepository.findOneBy({ id: reviewId })

                if (!movie) {
                    return {
                        error_id: 'UPDATE_MOVIE_NOT_FOUND',
                        message: 'An internal error has occurred.'
                    }
                }

                await this.movieReviewRepository.update(reviewId, movieUpdateData)

                const updatedMovie = await this.movieReviewRepository.findOneBy({
                    id: reviewId
                })

                return updatedMovie
            } catch (error) {
                logger.error(error)
                return {
                    error_id: 'UPDATE_MOVIE_REVIEW_INTERNAL_ERROR',
                    message: 'An internal error has occurred.'
                }
            }
        }
    }
}

const movieReviewRepository = ApiDataSource.getRepository(MovieReview)
const movieRepository = ApiDataSource.getRepository(MovieModel)

export default new MovieReviewController(movieReviewRepository, movieRepository)