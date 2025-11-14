import { IsNotEmpty, IsString, Length } from 'class-validator';

export class crearBarberoDto {
  @IsString({ message: 'No se aceptan numeros' })
  dniBarbero: string;
  @IsString()
  @IsNotEmpty({ message: 'EL campo no puede se nulo' })
  @Length(2, 50, { message: 'nombre debe tener entre dos a mas caracteres' })
  nombreBarbero: string;
} /**/
