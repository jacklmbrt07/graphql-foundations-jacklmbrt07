import { Request, Response, Router } from 'express'
import MovieReviewController from './MovieReview.controller'
import { validate } from 'uuid'
import { isError as isJoiError } from 'joi'
import status from 'http-status'

import { isControllerError } from '../../types'
import MovieController from '../movies/Movie.controller'
import logger from '../../services/LoggingService'

const movieReviewRouter = Router({ mergeParams: true })

movieReviewRouter.get('/', async (request: Request, response: Response) => {
    const { movieId} = request.params;

    if (validate(movieId)) {
        const movie = await MovieController.getMovieWithReviews(movieId)            
        if (movie) {
            response.json(movie.reviews)
        } else {
            return response.status(status.NOT_FOUND).json({
                message: `Movie with id:${movieId} was not found.`
            })
        }
    } else {
        return response.status(status.BAD_REQUEST).json({
            message: `The id provided: ${movieId} is not a valid uuid version 4.`
        })
    }
})

movieReviewRouter.get(
    '/:reviewId',
    async (request: Request, response: Response) => {
        const { movieId, reviewId } = request.params

        try {
            if (validate(movieId)) {
                const movie = await MovieController.getMovieById(movieId)
                if (movie) {
                    if (validate(reviewId)) {
                        const movieReview =
                            await MovieReviewController.getMovieReviewById(
                                reviewId
                            )
                        if (movieReview) {
                            return response.json(movieReview)
                        } else {
                            return response.status(status.NOT_FOUND).json({
                                message: `Moview review with id: ${reviewId} does not exists.`
                            })
                        }
                    } else {
                        return response.status(status.BAD_REQUEST).json({
                            message: `The id provided for the review: ${reviewId} is not a valid uuid version 4.`
                        })
                    }
                } else {
                    return response.status(status.NOT_FOUND).json({
                        message: `Movie with id:${movieId} was not found.`
                    })
                }
            } else {
                return response.status(status.BAD_REQUEST).json({
                    message: `The id provided for the movie: ${movieId} is not a valid uuid version 4.`
                })
            }
        } catch (error) {
            logger.error(error)
            return response.status(status.INTERNAL_SERVER_ERROR).json({
                message: `An internal error occurred.`
            })
        }
    }
)

movieReviewRouter.post('/', async (request, response) => {
    const { movieId } = request.params as { movieId: string }

    // validating the movie exists
    if (!validate(movieId)) {
        return response.status(status.BAD_REQUEST).json({
            message: `The id provided for the movie: ${movieId} is not a valid uuid version 4.`
        })
    } else {
        const movie = await MovieController.getMovieById(movieId)
        if (!movie) {
            return response.status(status.NOT_FOUND).json({
                message: `The id provided for the movie: ${movieId} is not a valid uuid version 4.`
            })
        }
    }

    // request input validation
    const newMovieReview = await MovieReviewController.createMovieReview(
        movieId,
        request.body
    )

    if (isJoiError(newMovieReview)) {
        response.status(status.BAD_REQUEST).json({
            message: newMovieReview.message
        })
    } else if (isControllerError(newMovieReview)) {
        response.status(status.INTERNAL_SERVER_ERROR).json({
            message: newMovieReview
        })
    } else {
        response.status(status.OK).json(newMovieReview)
    }
})

movieReviewRouter.delete('/:reviewId', async (request, response) => {
    try {
        const { reviewId, movieId } = request.params as {
            movieId: string
            reviewId: string
        }

        if (!validate(reviewId)) {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${reviewId} is not a valid uuid version 4.`
            })
        }
        if (!validate(movieId)) {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${movieId} is not a valid uuid version 4.`
            })
        }

        const movie = await MovieController.getMovieById(movieId)

        if (movie) {
            const review = await MovieReviewController.getMovieReviewById(
                reviewId
            )

            if (review) {
                const result =
                    await MovieReviewController.deleteMovieReviewById(reviewId)
                if (isControllerError(result)) {
                    logger.error(result)
                    return response.status(status.INTERNAL_SERVER_ERROR).json({
                        message: `An error ocurrent when deleting the movie review.`
                    })
                } else {
                    return response.status(status.OK).json()
                }
            } else {
                return response.status(status.NOT_FOUND).json({
                    message: `Movie Review with id:${reviewId} was not found.`
                })
            }
        } else {
            return response.status(status.NOT_FOUND).json({
                message: `Movie with id:${movieId} was not found.`
            })
        }
    } catch (error) {
        logger.error(error)
        return response.status(status.INTERNAL_SERVER_ERROR).json({
            message: `An internal error occurred.`
        })
    }
})

movieReviewRouter.patch('/:reviewId', async (request, response) => {
    try {
        const { reviewId, movieId } = request.params as {
            reviewId: string
            movieId: string
        }

        if (!validate(reviewId)) {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${reviewId} is not a valid uuid version 4.`
            })
        }
        if (!validate(movieId)) {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${movieId} is not a valid uuid version 4.`
            })
        }

        const movie = await MovieController.getMovieById(movieId)

        if (!movie) {
            return response.status(status.NOT_FOUND).json({
                message: `Movie with id: ${movieId} does not exists.`
            })
        }

        const updateResult = await MovieReviewController.updateMovieReviewById(
            reviewId,
            request.body
        )

        if (isJoiError(updateResult)) {
            response.status(status.BAD_REQUEST).json({
                message: updateResult.message
            })
        } else if (isControllerError(updateResult)) {
            if (
                updateResult.error_id === 'UPDATE_MOVIE_REVIEW_INTERNAL_ERROR'
            ) {
                response.status(status.INTERNAL_SERVER_ERROR).json({
                    message: updateResult.message
                })
            } else if (
                updateResult.error_id === 'UPDATE_MOVIE_REVIEW_NOT_FOUND'
            ) {
                response.status(status.NOT_FOUND).json({
                    message: `Movie Review with id: ${reviewId} not found.`
                })
            }
        } else {
            response.status(status.OK).json(updateResult)
        }
    } catch (error) {
        logger.error(error)
        return response.status(status.INTERNAL_SERVER_ERROR).json({
            message: `An internal error occurred.`
        })
    }
})

export default movieReviewRouter