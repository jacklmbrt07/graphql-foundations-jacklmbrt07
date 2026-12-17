import dbSource from './ApiDataSource'
import logger from '../services/LoggingService'

export default async function connectDb() {
    logger.info(`Connecting to database on: ${process.env.DB_HOST}:${process.env.DB_PORT}`)

    try {
        await dbSource.initialize()

        logger.info('Database connected successfully!')
    } catch (error) {
        logger.error('Failed to connect to the database')
        logger.error(error)
    }

    return dbSource
}
