import dayjs from 'dayjs' 
import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToMany,
    JoinTable
} from 'typeorm'
import Movie from '../movies/Movie.model'

@Entity()
export default class Actor{
    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    firstName!: string

    @Column()
    lastName!: string

    @Column({nullable: true})
    birthDate!: Date

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date

    @ManyToMany(() => Movie, movie => movie.cast)
    @JoinTable()
    movies!: Movie[]
}