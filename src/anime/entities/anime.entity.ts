import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Genero } from "../../generos/entities/genero.entity.js";

@Entity()
export class Anime {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('int', {
        unique: true,
        nullable: true
    })
    kitsuID: number

    @Column('text', {
        unique: true
    })
    titulo: string

    @Column('text', {
        nullable: true
    })
    sinopsis: string

    @Column('int', {
        nullable: true
    })
    episodios: number

    @Column('int', {
        nullable: true
    })
    anio: number

    @Column('float', {
        nullable: true
    })
    puntuacion: number

    @Column('text', {
        nullable: true
    })
    imagen: string


    @ManyToMany(
        () => Genero, (genero) => genero.anime)
    @JoinTable()
    genero: Genero[]

}
