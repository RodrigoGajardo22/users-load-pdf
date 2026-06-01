import {
  IsString,
  IsArray,
  ValidateNested,
  IsBoolean,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';

class OpcionDto {
  @IsString()
  texto: string;

  @IsBoolean()
  esCorrecta: boolean;
}

export class CreatePreguntaDto {
  @IsUUID()
  examenId: string;

  @IsString()
  texto: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OpcionDto)
  opciones: OpcionDto[];
}
