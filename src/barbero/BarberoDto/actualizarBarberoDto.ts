import { IsOptional, IsString } from 'class-validator';

export class actualizarBarberoDto {
  @IsString({ message: 'No se aceptan numeros' })
  @IsOptional()
  dniBarbero?: string;
  @IsString()
  @IsOptional()
  nombreBarbero?: string;
}
