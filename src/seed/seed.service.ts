import { BadRequestException, Injectable } from '@nestjs/common';
import { AnimeResponse } from './interfaces/kitsu-response.interface.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Anime } from '../anime/entities/anime.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Anime)
    private readonly animeRepository: Repository<Anime>,
  ) {}

  async executeSeed() {
    const url =
      'https://kitsu.io/api/edge/anime?sort=popularityRank&page[limit]=20&page[offset]=1&include=categories';

    const resp = await fetch(url);

    if (!resp)
      throw new BadRequestException('No se ha podido hacer el fetch a la url');

    const json = (await resp.json()) as AnimeResponse;

    const animes = json.data.map((item) => ({
      kitsuID: +item.id,
      titulo: item.attributes.canonicalTitle,
      sinopsis: item.attributes.synopsis,
      episodios: item.attributes.episodeCount,
      anio: item.attributes.startDate
        ? Number(item.attributes.startDate.slice(0, 4))
        : undefined,
      puntuacion: item.attributes.averageRating
        ? Number(item.attributes.averageRating)
        : undefined,
      imagen: item.attributes.posterImage.original,
    }));

    this.crearVarios(animes);
  }
  crearVarios(animes: Partial<Anime>[]) {
    return this.animeRepository.save(this.animeRepository.create(animes));
  }
}
