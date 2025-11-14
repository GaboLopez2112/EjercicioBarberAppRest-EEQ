import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { crearClienteDto } from './clienteDto/clienteDto';
import { clienteEntity } from './clienteEntity/clienteEntity';
import { actualizarClienteDto } from './clienteDto/actualizarClienteDto';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}
  @Post('crear')
  async crearCliente(
    @Body() nuevoCliente: crearClienteDto,
  ): Promise<clienteEntity> {
    return await this.clienteService.crearCliente(nuevoCliente);
  }
  @Get('listar')
  async listarcliente() {
    return this.clienteService.listarCliente();
  }
  @Get(':id')
  async listarClienteById(@Param('id') idC: string) {
    return this.clienteService.listarClienteById(Number(idC));
  }
  @Put(':id')
  async actualizarCliente(
    @Param('id') idCl: string,
    @Body() data: actualizarClienteDto,
  ) {
    return this.clienteService.actualizarCliente(Number(idCl), data);
  }
  @Delete(':id')
  async eliminarCliente (@Param('id') idCli:string){
    return this.clienteService.eliminarCliente(Number(idCli));
  }
}
