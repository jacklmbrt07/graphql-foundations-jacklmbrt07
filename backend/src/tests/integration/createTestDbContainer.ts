import path from 'path'
import { GenericContainer, StartedTestContainer } from 'testcontainers'

export default async function createTestDbContainer(): Promise<StartedTestContainer> {
    return await new GenericContainer('postgres')
        .withCopyFilesToContainer([{
            source: path.join(__dirname, '../../../.db/sql/create_tables.sql'),
            target: '/docker-entrypoint-initdb.d/create_tables.sql'
        },
        {
            source: path.join(__dirname, '../../../.db/sql/fill_tables.sql'),
            target: '/docker-entrypoint-initdb.d/fill_tables.sql'
        }]) 
        .withEnvironment({
            'POSTGRES_USER': process.env.DB_USER || 'root',
            'POSTGRES_PASSWORD': process.env.DB_PASSWORD || 'theSeniorDev',
            'POSTGRES_DB': process.env.DB_NAME || 'movie_api_db'
        })
        .withExposedPorts(5432)
        .start()
}
