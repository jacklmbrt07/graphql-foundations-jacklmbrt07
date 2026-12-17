import { Request, Response, NextFunction } from 'express'
import status from 'http-status'

export default (
    error: Error,
    request: Request,
    response: Response,
    next: NextFunction
) => {
    console.error(error)
    response.status(status.INTERNAL_SERVER_ERROR).json({
        message: 'An internal error occurred. Please try again later.'
    })
}
