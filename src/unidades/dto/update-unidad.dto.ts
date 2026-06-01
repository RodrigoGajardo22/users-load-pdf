import { IsString, IsInt, Min, IsOptional } from 'class-validator';

export class UpdateUnidadDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  orden?: number;
}
