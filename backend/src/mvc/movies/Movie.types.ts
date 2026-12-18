import Movie from './Movie.model'

export interface MovieQuery {
  title?: string
}

export interface MovieWithRelationIds extends Movie {
  spokenLanguagesIds: string[]
}
