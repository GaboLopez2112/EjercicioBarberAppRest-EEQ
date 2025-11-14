import { IsOptional, IsString, Length } from 'class-validator';

export class actualizarCorteDto {
  @IsString()
  @IsOptional()
  nombreCorte: string;
  @IsString()
  @Length(0, 500, { message: 'ha alcanzado la capacidad de caracteres' })
  @IsOptional()
  detalleCorte: string;
}
