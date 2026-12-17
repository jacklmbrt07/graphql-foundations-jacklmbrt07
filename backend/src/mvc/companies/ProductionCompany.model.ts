import { PrimaryColumn, Entity, Column, ManyToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import Movie from "../movies/Movie.model";


@Entity()
export default class ProductionCompany{
    @PrimaryColumn()
    id!: number

    @Column()
    name!: string

    @Column({ nullable: true})
    originCountry!: string

    @Column({ nullable: true})
    logoPath!: string

    @ManyToMany(() => Movie, movie => movie.productionCompanies)
    movies!: Movie[]

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}