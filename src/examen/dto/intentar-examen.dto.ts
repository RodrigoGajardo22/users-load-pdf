import { IsArray, ValidateNested, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

class RespuestaDto {
  @IsUUID()
  preguntaId: string;

  @IsUUID()
  opcionId: string;
}

export class IntentarExamenDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RespuestaDto)
  respuestas: RespuestaDto[];
}
