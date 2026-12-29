import {
    IsArray,
    IsInt,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    MinLength,
} from 'class-validator';

export class CreateAnimeDto {
    @IsString()
    @MinLength(1)
    titulo: string;

    @IsString()
    @IsOptional()
    @MinLength(1)
    sinopsis: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    episodios: number;

    @IsOptional()
    @IsInt()
    @Min(1950)
    anio: number;

    @IsOptional()
    @IsNumber()
    puntuacion: number;

    @IsOptional()
    @IsString()
    @MinLength(1)
    imagen: string;

    @IsArray()
    @IsString({ each: true })
    generos: string[];
}
