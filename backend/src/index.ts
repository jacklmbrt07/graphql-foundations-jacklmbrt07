import createServer from './createServer'
import config from './config'
import { ApplicationServer } from './types'
import logger from './services/LoggingService'

createServer(config).then((appSever: ApplicationServer) => {
    // HTTPS server was ommited for simplicity
    appSever.app.listen(config.port, () => {
        logger.info(`REST API Server is running at: http://localhost:${config.port}/`)
        logger.info(`REST API Docs: http://localhost:${config.port}/docs`)
        logger.info(`GraphQL running at: http://localhost:${config.port}/graphql`)
    })
})
