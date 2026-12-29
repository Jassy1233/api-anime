import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { SeedModule } from './seed/seed.module.js';
import { GenerosModule } from './generos/generos.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AnimeModule } from './anime/anime.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    autoLoadEntities: true,
    synchronize: true

  })
  ,SeedModule
  ,GenerosModule, AnimeModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
