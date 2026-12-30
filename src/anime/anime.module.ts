import { Module } from '@nestjs/common';
import { AnimeService } from './anime.service.js';
import { AnimeController } from './anime.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Anime } from './entities/anime.entity.js';
import { GenerosModule } from '../generos/generos.module.js';
import { Genero } from '../generos/entities/genero.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Anime, Genero]), GenerosModule],
  controllers: [AnimeController],
  providers: [AnimeService],
  exports: [AnimeService]
})
export class AnimeModule {}
