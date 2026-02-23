import { IsString, IsInt, Min, IsNotEmpty } from 'class-validator';

export class CreateUnidadDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsInt()
  @Min(1)
  orden: number;
}