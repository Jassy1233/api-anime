import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAnimeDto } from './dto/create-anime.dto.js';
import { UpdateAnimeDto } from './dto/update-anime.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Anime } from './entities/anime.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';

@Injectable()
export class AnimeService {
  constructor(
    @InjectRepository(Anime)
    private readonly animeRepository: Repository<Anime>,
    
    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>
  ) {}

  async create(createAnimeDto: CreateAnimeDto) {
    
    const { generos, ...dataAnime } = createAnimeDto

    try {

      let generosEncontrados = await this.generoRepository.findBy({
        name: In(generos)
      })

      let anime = this.animeRepository.create({
        ...dataAnime,
        genero: generosEncontrados
      });

      await this.animeRepository.save(anime)

      return anime;
    } catch (error) {
      throw new BadRequestException('No se ha podido crear');
    }
  }

  async findAll() {
    const result = await this.animeRepository.find()

    return result
  }

  async findOne(id: string) {
    const result = await this.animeRepository.findOneBy({id})

    return result
  }

  update(id: number, updateAnimeDto: UpdateAnimeDto) {
    return `This action updates a #${id} anime`;
  }

  remove(id: number) {
    return `This action removes a #${id} anime`;
  }
}
