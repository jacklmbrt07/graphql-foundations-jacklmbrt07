import {
    BaseEntity,
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn
} from 'typeorm'
import Movie from '../movies/Movie.model'

@Entity()
export default class MovieReview{
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    authorName!: string

    @Column()
    content!: string

    @Column()
    rating!: number

    @ManyToOne(() => Movie, (movie) => movie.reviews)
    movie!: Movie

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}
