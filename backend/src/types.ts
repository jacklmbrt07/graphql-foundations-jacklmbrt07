import { Server } from 'http'
import { DataSource } from 'typeorm'
import { BaseContext } from '@apollo/server'
import DataLoader from 'dataloader'
import Language from './mvc/languages/Language.model'

export interface ServerConfig {
    port?: number
    db: dbConfig,
}

export interface dbConfig {
    port: number
    host: string
    database: string
    user: string
    password: string

}

export interface ApplicationServer {
    app: Server
    dbClient: DataSource
}

export interface ControllerError {
    error_id: string
    message: string
}

export function isControllerError(value: any): value is ControllerError {
    return value.error_id !== undefined
}

// Generic Pagination Interface
export interface Pagination<T>{
    data: T[],
    page: number,
    limit: number,
    lastPage: number
}

export interface GraphQAppContext extends BaseContext {
    dataLoaders: {
      languageLoader: DataLoader<string, Language>;
    };
  }
