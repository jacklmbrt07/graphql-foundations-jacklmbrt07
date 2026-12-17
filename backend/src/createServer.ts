import express from 'express'
import compression from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import hpp from 'hpp'
import swaggerUi from 'swagger-ui-express'
import actuator from 'express-actuator'
import http from 'http'

import createDbConnection from './database/createDbConnection'
import { ApplicationServer, ServerConfig } from './types'
import movieRouter from './mvc/movies/Movie.router'
import movieReviewRouter from './mvc/movieReviews/MovieReview.router'
import { loggerMiddleware } from './services/LoggingService'

import { swaggerDocument, swaggerOptions } from './middleware/swagger'
import errorHandlerMiddleware from './middleware/errorHandlerMiddleware'
import limiter from './middleware/rateLimiterMiddleware'
import CachingService from './services/CachingService'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express4'
import typeDefs from './graphql/schema'
import resolvers from './graphql/resolvers'

async function createServer(config: ServerConfig): Promise<ApplicationServer> {
    // 1. Create an Express application
    const app = express()

    // 1.1 Create a plain HTTP server
    const httpServer = http.createServer(app)

    // 2. Bootstrap the application dependencies -- databases, caches, etc.
    const dataSourceInstance = await createDbConnection()

    // 3. Middlewares
    // 3.1 Security Middlewares
    app.use(
        cors({
            origin: '*',
            methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
            preflightContinue: false,
            optionsSuccessStatus: 204
        })
    ) // Cross-Origin Resource Sharing
    // app.use(helmet()) // HTTP headers security
    app.use(hpp()) // Parameter Pollution attacks
    // app.use(limiter) // Rate limiting (DDoS protection

    // 3.2 Performance Middlewares
    app.use(compression()) // Gzip compression
    // app.use(CachingService.middleware()) // Caching Middleware

    // 3.3 Observability Middlewares
    app.use(loggerMiddleware) // Request logging
    app.use(errorHandlerMiddleware) // Error logging
    app.use(actuator()) // Application health monitoring

    // 3.4 Request Parsing Middlewares
    app.use(express.json()) // JSON body parser
    app.use(express.urlencoded({ extended: true })) // URL-encoded body parser

    // 3.5 API Documentation Middlewares
    app.use(
        '/docs',
        swaggerUi.serve,
        swaggerUi.setup(swaggerDocument, {
            swaggerOptions
        })
    )
    app.get('/docs-json/swagger.json', (req, res) => res.json(swaggerDocument)) // serve the swagger.json file

    // 4. Add Requests Handlers
    movieRouter.use('/:movieId/reviews', movieReviewRouter)
    app.use('/api/movies', movieRouter) // URL versioned API

    // 5. Adding GraphQL Server
    // 5.1 Create an Apollo Server
    const server = new ApolloServer({
        typeDefs,
        resolvers
    })

    // 5.2 Start the Apollo Server
    await server.start()

    // 5.3 Apply the Apollo Server to the Express application
    app.use('/', expressMiddleware(server))

    return {
        app: httpServer, // Return the Express application
        dbClient: dataSourceInstance // Return the database client
    }
}

export default createServer
