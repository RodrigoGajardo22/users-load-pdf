import { IsString, IsEnum, IsUrl, IsUUID, IsOptional } from 'class-validator';

export class UpdateRecursoDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsEnum(['pdf', 'youtube', 'spotify'])
  tipo?: string;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsOptional()
  @IsUUID()
  unidadId?: string;
}
