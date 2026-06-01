import {
  IsString,
  IsUUID,
  IsNumber,
  Min,
  Max,
  IsOptional,
} from 'class-validator';

export class CreateExamenDto {
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  notaMinima: number;

  @IsUUID()
  unidadId: string;
}
