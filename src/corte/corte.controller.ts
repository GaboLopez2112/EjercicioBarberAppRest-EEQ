import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { crearCorteDto } from './corteDto/corteDto';
import { CorteService } from './corte.service';
import { corteEntity } from './corteEntity/corteEntity';
import { actualizarCorteDto } from './corteDto/actualizarCorteDto';

@Controller('corte')
export class CorteController {
  constructor(private readonly corteService: CorteService) {}
  @Post('crear')
  async agregarCorte(@Body() nuevoCorte: crearCorteDto): Promise<corteEntity> {
    return await this.corteService.agregarCorte(nuevoCorte);
  }
  @Get('listar')
  async listarcortes() {
    return this.corteService.listarCorte();
  }
  @Get(':id')
  async listarCorteById(@Param('id') idC: string) {
    return this.corteService.listarCorteById(Number(idC));
  }
  @Put(':id')
  async actualizarCorte(
    @Param('id') idCo: number,
    @Body() data: actualizarCorteDto,
  ) {
    return this.corteService.actualizarCorte(Number(idCo), data);
  }
  @Delete(':id')
  async eliminarCorte(@Param('id') idCor: string) {
    return this.corteService.eliminarCorte(Number(idCor));
  }
}
