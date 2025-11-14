import { IsString } from 'class-validator';

export class crearCitaDto {
  @IsString()
  fechaCita: string;
  idBarbero: number;
  idCliente: number;
  idCorte: number;
}
