import dayjs from 'dayjs' 
import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToMany,
    ManyToMany,
    CreateDateColumn,
    UpdateDateColumn,
    JoinTable
} from 'typeorm'

import MovieReview from '../movieReviews/MovieReview.model'
import Actor from '../actors/Actor.model'
import ProductionCompany from '../companies/ProductionCompany.model'
import Language from '../languages/Language.model'
import Country from '../countries/Country.model'

@Entity()
export default class Movie{
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    title!: string

    @Column({ nullable: true })
    overview!: string

    @Column({ nullable: true })
    tagline!: string

    @Column({ type: 'integer', nullable: true })
    runtime!: string

    @Column({
        type: 'date',
        nullable: false,
        transformer: {
            from(value: string): string {
                return dayjs(value).format('YYYY-MM-DD')
            },
            to(value: string): string {
                return value
            }
        }
    })
    releaseDate!: Date

    @Column({ nullable: true })
    revenue!: number

    @Column({ nullable: true })
    posterPath!: string

    @OneToMany(() => MovieReview, (review) => review.movie, {
        eager: true,
        nullable: true
    })
    reviews!: MovieReview[]

    @ManyToMany(() => Actor, (actor) => actor.movies)
    cast!: Actor[]

    @Column({ nullable: true})
    tmdbId!: string

    @ManyToMany(() => Language)
    @JoinTable()
    spokenLanguages!: Language[]

    @ManyToMany(() => Country)
    @JoinTable()
    productionCountries!: Country[]

    @ManyToMany(() => ProductionCompany)
    @JoinTable()
    productionCompanies!: ProductionCompany[]

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}