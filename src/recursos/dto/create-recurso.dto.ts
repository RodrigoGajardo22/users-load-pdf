import { IsString, IsEnum, IsUUID, IsOptional } from 'class-validator';

export class CreateRecursoDto {
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsEnum(['pdf'])
  tipo: string;

  @IsOptional()
  url?: string;

  @IsOptional()
  @IsUUID()
  unidadId?: string;

  @IsString()
  unidadNombre: string;
}
