import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Anime } from "../../anime/entities/anime.entity.js";

@Entity()
export class Genero {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column('text', {
        unique: true
    })
    name: string

    @ManyToMany(
        () => Anime, (anime) => anime.genero)
        anime: Anime[]

}