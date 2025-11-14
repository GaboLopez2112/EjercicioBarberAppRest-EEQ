import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CitaService } from './cita.service';
import { crearCitaDto } from './citaDto/citaDto';
import { actualizarCitaDto } from './citaDto/actualizarCitaDto';

@Controller('cita')
export class CitaController {
  constructor(private readonly citaService: CitaService) {}
  @Post('crear')
  async crearCita(@Body() nuevaCita: crearCitaDto) {
    return this.citaService.crearCita(nuevaCita);
  }
  @Get('listar')
  async listarcita() {
    return this.citaService.listarCita();
  }
  @Get(':id')
  async encontrarCitaById(@Param('id') idCi: string) {
    return this.citaService.encontrarCitaById(Number(idCi));
  }
  @Put(':id')
  async actualizarCita(
    @Param('id') idC: string,
    @Body() data: actualizarCitaDto,
  ) {
    return this.citaService.actualizarCita(Number(idC), data);
  }
  @Delete(':id')
  async eliminarCita(@Param('id') idCita: string) {
    return this.citaService.eliminarCita(Number(idCita));
  }
}
