import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { clienteEntity } from './clienteEntity/clienteEntity';
import { Repository } from 'typeorm';
import { crearClienteDto } from './clienteDto/clienteDto';
import { actualizarClienteDto } from './clienteDto/actualizarClienteDto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(clienteEntity)
    private clienteRepository: Repository<clienteEntity>,
  ) {}
  async crearCliente(nuevoCliente: crearClienteDto): Promise<clienteEntity> {
    const cliente = this.clienteRepository.create(nuevoCliente);
    return await this.clienteRepository.save(cliente);
  }
  async listarCliente() {
    return this.clienteRepository.find();
  }
  async listarClienteById(idC: number) {
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente: idC },
    });
    if (!cliente) {
      throw new Error(`ID ${idC} no encotrado`);
    }
    return cliente;
  }
  async actualizarCliente(idCl: number, data: actualizarClienteDto) {
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente: idCl },
    });
    if (!cliente) {
      throw new Error(`el id numero ${idCl} no es valido o no existe`);
    }
    cliente.dniCliente = data.dniCliente || cliente.dniCliente;
    cliente.nombreCliente = data.nombreCliente || cliente.nombreCliente;
    const clienteActualizado = await this.clienteRepository.save(cliente);
    return {
      mensaje: `Cliente con ID ${idCl} Actualizado`,
      clienteActualizado,
    };
  }
  async eliminarCliente(idCli: number) {
    const cliente = await this.clienteRepository.findOne({
      where: {
        idCliente: idCli,
      },
    });
    if (!cliente) {
      throw new Error(`El cliente con id ${idCli} no se a encotrado`);
    }
    const clienteElimnado = await this.clienteRepository.remove(cliente);
    return {
      mensaje: `pesona con numero de ID: ${idCli} ha sido eliminada`,
      clienteElimnado,
    };
  }
}
