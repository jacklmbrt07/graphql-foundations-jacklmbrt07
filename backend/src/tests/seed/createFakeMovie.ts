import { faker } from '@faker-js/faker'
import dayjs from 'dayjs'
import { DataSource } from 'typeorm'

import Movie from '../../mvc/movies/Movie.model'
import logger from '../../services/LoggingService'
import MovieReview from '../../mvc/movieReviews/MovieReview.model'

export default async function createFakeMovie(dataSourceInstance:DataSource) {
    // Get the movie repository
    const movieRepository = dataSourceInstance.getRepository(Movie)

    // Create a new movie
    const newMovie = movieRepository.create({
        release_date: dayjs(faker.date.past()).format('YYYY-MM-DD'),
        title: faker.lorem.sentence(5),
        overview: faker.lorem.paragraph(10),
        tagline: faker.hacker.phrase(),
        runtime: '01:34:00',
        revenue: Number(faker.string.numeric(6)),
        poster_path: faker.image.url()
    })

    // Save the new movie
    const movie = await movieRepository.save(newMovie)

    // Adding two reviews to the movie
    const reviewRepository = dataSourceInstance.getRepository(MovieReview)
    const review1 = await reviewRepository.save({
        movie,
        rating: 5,
        content: faker.lorem.paragraph(3),
        author_name: faker.person.fullName(),
    })

    const review2 = await reviewRepository.save({
        movie,
        rating: 3,
        content: faker.lorem.paragraph(3),
        author_name: faker.person.fullName(),
    })

    // Log the new movie
    logger.info('New movie created:')
    logger.info(JSON.stringify(newMovie, null, 2))
    logger.info(JSON.stringify(newMovie.reviews, null, 2))

    return newMovie
}


