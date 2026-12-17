import { env } from 'process'

env.AUTH_PASSWORD = 'password'
env.AUTH_USER = 'admin'
// env.NODE_ENV = 'test' - already set by default

// db config
env.DB_HOST = 'localhost' 
env.DB_NAME = 'movie_api_db'
env.DB_PASSWORD = 'theSeniorDev'
env.DB_PORT = '5432'
env.DB_USER = 'root'
