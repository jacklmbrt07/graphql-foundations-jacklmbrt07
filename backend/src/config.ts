import dotnev from 'dotenv-flow'
import { ServerConfig } from './types'

// loading env variables
dotnev.config()

const config: ServerConfig = {
    port: process.env.PORT ? parseInt(process.env.PORT) : 3000,
    db: {
        port: parseInt(process.env.DB_PORT || '3306'),
        host: process.env.DB_HOST || 'localhost',
        database: process.env.DB_NAME || 'movie_api_db',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'theSeniorDev'
    }
}

export default config
