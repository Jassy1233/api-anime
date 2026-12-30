import { Module } from '@nestjs/common';
import { SeedService } from './seed.service.js';
import { SeedController } from './seed.controller.js';
import { AnimeService } from '../anime/anime.service.js';
import { AnimeModule } from '../anime/anime.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Anime } from '../anime/entities/anime.entity.js';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [AnimeModule, TypeOrmModule.forFeature([Anime])]
})
export class SeedModule {}
