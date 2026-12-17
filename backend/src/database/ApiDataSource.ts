import { DataSource } from 'typeorm'
import config from '../config';

// Run the migration automatically only in the test environment
const synchronize = process.env.NODE_ENV === 'test' ? true : false;

const dbSource = new DataSource({
    type: 'postgres',
    username: config.db.user,
    host: config.db.host,
    database: 'movie_api_db',
    password: config.db.password,
    entities: ['./src/**/*.model.ts'],
    migrations: ['./src/database/migrations/*.ts'],
    migrationsRun: synchronize,
    logging: true,
    logger: 'advanced-console',
    synchronize: true,
    port: config.db.port
})

export default dbSource