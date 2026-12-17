import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn
} from 'typeorm'

@Entity()
export default class Country {
    @PrimaryGeneratedColumn('uuid')
    id!: string
    
    @Column()
    name!: string
    
    @Column()
    iso31661!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}
