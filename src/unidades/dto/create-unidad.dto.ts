import { IsString, IsInt, Min, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateUnidadDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  orden?: number;
}
