import {
  IsString,
  IsUUID,
  IsNumber,
  Min,
  Max,
  IsOptional,
} from 'class-validator';

export class UpdateExamenDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  notaMinima?: number;

  @IsOptional()
  @IsUUID()
  unidadId?: string;
}
