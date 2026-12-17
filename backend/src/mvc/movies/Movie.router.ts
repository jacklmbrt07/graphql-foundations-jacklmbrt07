import { Request, Response, Router } from 'express'
import { validate } from 'uuid'
import { isError as isJoiError } from 'joi'
import status from 'http-status'

import MovieController from './Movie.controller'
import { isControllerError } from '../../types'
import logger from '../../services/LoggingService'

const movieRouter = Router()

movieRouter.get('/', async (request: Request, response: Response) => {
    // parse the query parameters
    // parse the request paramers and call the controller    
    const { page = '0', limit = '10', title = '' } = request.query;
    const parsedPage = parseInt(page as string, 10);
    const parsedLimit = parseInt(limit as string, 10);

    // business logic - generic and ideally reusable
    const query = {
        title: title as string
    } // TODO - write a joi validatior for the title query parameter

    // call the controller
    const paginatedMovieList = await MovieController.getMovieList(query, parsedPage, parsedLimit)

    // fabricate the response
    response.json(paginatedMovieList)
})

movieRouter.get('/:id', async (request: Request, response: Response) => {
    const id: string = request.params.id

    try {
        if (validate(id)) {
            const movie = await MovieController.getMovieById(id)
            if (movie) {
                return response.json(movie)
            } else {
                return response.status(status.NOT_FOUND).json({
                    message: `Movie with id:${id} was not found.`
                })
            }
        } else {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${id} is not a valid uuid version 4.`
            })
        }
    } catch (error) {
        logger.error(error)
        return response.status(status.INTERNAL_SERVER_ERROR).json({
            message: `An internal error occurred.`
        })
    }
})

movieRouter.post('/', async (request, response) => {
    // request input validation
    const newMovie = await MovieController.createMovie(request.body)

    if (isJoiError(newMovie)) {
        response.status(status.BAD_REQUEST).json({
            message: newMovie.message
        })
    } else if (isControllerError(newMovie)) {
        response.status(status.INTERNAL_SERVER_ERROR).json({
            message: newMovie
        })
    } else {
        response.status(status.OK).json(newMovie)
    }
})

movieRouter.delete('/:id', async (request, response) => {
    try {
        const id: string = request.params.id

        if (id && validate(id)) {
            const movie = await MovieController.getMovieById(id)
            if (movie) {
                const result = await MovieController.deleteMovieById(id)
                if (isControllerError(result)) {
                    logger.error(result)
                    return response.status(status.INTERNAL_SERVER_ERROR).json({
                        message: `An error ocurrent when deleting the movie.`
                    })
                } else {
                    return response.status(status.CREATED).json()
                }
            } else {
                return response.status(status.NOT_FOUND).json({
                    message: `Movie with id:${id} was not found.`
                })
            }
        } else {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${id} is not a valid uuid version 4.`
            })
        }
    } catch (error) {
        logger.error(error)
        return response.status(status.INTERNAL_SERVER_ERROR).json({
            message: `An internal error occurred.`
        })
    }
})

movieRouter.patch('/:id', async (request, response) => {
    try {
        const id = request.params.id

        if (validate(id)) {
            const updateResult = await MovieController.updateMovieById(
                id,
                request.body
            )

            if (isJoiError(updateResult)) {
                response.status(status.BAD_REQUEST).json({
                    message: updateResult.message
                })
            } else if (isControllerError(updateResult)) {
                if (updateResult.error_id === 'UPDATE_MOVIE_INTERNAL_ERROR') {
                    response.status(status.INTERNAL_SERVER_ERROR).json({
                        message: updateResult.message
                    })
                } else if (updateResult.error_id === 'UPDATE_MOVIE_NOT_FOUND') {
                    response.status(status.NOT_FOUND).json({
                        message: `Movie with id: ${id} not found.`
                    })
                }
            } else {
                response.status(status.OK).json(updateResult)
            }
        } else {
            return response.status(status.BAD_REQUEST).json({
                message: `The id provided: ${id} is not a valid uuid version 4.`
            })
        }
    } catch (error) {
        logger.error(error)
        return response.status(status.INTERNAL_SERVER_ERROR).json({
            message: `An internal error occurred.`
        })
    }
})

export default movieRouter