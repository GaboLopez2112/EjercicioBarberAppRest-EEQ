import { IsNotEmpty, IsString, Length } from 'class-validator';

export class crearClienteDto {
  @IsString({ message: 'Solo caracteres no se acepta numeros' })
  dniCliente: string;
  @IsString()
  @IsNotEmpty({ message: 'Campo no debe ser vacio' })
  @Length(2, 50, { message: 'El nombre debe tener mas caracteres' })
  nombreCliente: string;
}
