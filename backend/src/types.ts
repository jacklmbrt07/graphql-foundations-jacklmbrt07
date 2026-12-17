import { Application } from 'express'
import { DataSource } from 'typeorm'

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
    app: Application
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
