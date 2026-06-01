import { IsString, IsEnum, IsUrl, IsUUID, IsOptional } from 'class-validator';

export class CreateRecursoLinkDto {
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsEnum(['youtube', 'spotify'])
  tipo: string;

  @IsUrl()
  url: string;

  @IsOptional()
  @IsUUID()
  unidadId?: string;
}
