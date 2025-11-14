import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { barberoService } from './barbero.service';
import { crearBarberoDto } from './BarberoDto/barberoDto';
import { barberoEntity } from './barberoEntity/barberoEntity';
import { actualizarCitaDto } from '../cita/citaDto/actualizarCitaDto';
import { actualizarBarberoDto } from './BarberoDto/actualizarBarberoDto';

@Controller('barbero')
export class BarberoController {
  constructor(private readonly barberoService: barberoService) {}
  @Post('crear')
  async crearBarbero(
    @Body() nuevoBarbero: crearBarberoDto,
  ): Promise<barberoEntity> {
    return this.barberoService.crearBarbero(nuevoBarbero);
  }
  @Get('listar')
  async listarbarbero() {
    return this.barberoService.listarBarbero();
  }
  @Get(':id')
  async barberoById(@Param('id') idB: string) {
    return this.barberoService.barberoById(Number(idB));
  }
  @Put(':id')
  async actualizarBarbero(
    @Param('id') idB: string,
    @Body() data: actualizarBarberoDto,
  ) {
    return this.barberoService.actualizarBarbero(Number(idB), data);
  }
  @Delete(':id')
  async eliminarBarbero(@Param('id') idB: number) {
    return this.barberoService.eliminarBarbero(Number(idB));
  }
}
