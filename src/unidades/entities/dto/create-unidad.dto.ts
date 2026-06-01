import { IsString, IsInt, Min } from 'class-validator';

export class CreateUnidadDto {
  @IsString()
  titulo: string;

  @IsInt()
  @Min(1)
  orden: number;
}
