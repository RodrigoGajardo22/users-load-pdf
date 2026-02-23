import { IsString, IsEnum, IsUrl, IsUUID, IsOptional } from 'class-validator';

export class CreateRecursoDto {
  @IsString()
  nombre: string;

  @IsEnum(['pdf', 'video'])
  tipo: string;

 @IsOptional()
  url?: string;

  @IsUUID()
  unidadId: string; // Para vincularlo a la unidad correspondiente

  @IsUUID()
  autorId: string; // Por ahora lo enviamos manual hasta tener el JWT

  @IsString()
  unidadNombre: string; // Nuevo campo para la carpeta
}