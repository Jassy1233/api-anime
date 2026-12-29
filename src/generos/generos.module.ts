import { Module } from '@nestjs/common';
import { GenerosService } from './generos.service.js';
import { GenerosController } from './generos.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Genero } from './entities/genero.entity.js';

@Module({
  controllers: [GenerosController],
  providers: [GenerosService],
  imports:[TypeOrmModule.forFeature([Genero])],
  exports: [GenerosService]
})
export class GenerosModule {}
