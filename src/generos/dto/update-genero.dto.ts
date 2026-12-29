import { PartialType } from '@nestjs/mapped-types';
import { CreateGeneroDto } from './create-genero.dto.js';

export class UpdateGeneroDto extends PartialType(CreateGeneroDto) {}
