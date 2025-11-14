import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { citaEntity } from './citaEntity/citaEntity';
import { Repository } from 'typeorm';
import { crearCitaDto } from './citaDto/citaDto';
import { corteEntity } from '../corte/corteEntity/corteEntity';
import { barberoEntity } from '../barbero/barberoEntity/barberoEntity';
import { clienteEntity } from '../cliente/clienteEntity/clienteEntity';
import { actualizarCitaDto } from './citaDto/actualizarCitaDto';

@Injectable()
export class CitaService {
  constructor(
    @InjectRepository(citaEntity)
    private citaRepository: Repository<citaEntity>,
    @InjectRepository(corteEntity)
    private corteRepository: Repository<corteEntity>,
    @InjectRepository(barberoEntity)
    private barberoRepository: Repository<barberoEntity>,
    @InjectRepository(clienteEntity)
    private clienteRepository: Repository<clienteEntity>,
  ) {}
  async crearCita(crearCita: crearCitaDto) {
    /*---------------------------Verificar Corte-----------------------------------------------*/
    const corte = await this.corteRepository.findOne({
      where: { idCorte: crearCita.idCorte },
    });
    if (!corte) {
      throw new Error('el corte no existe');
    }
    /*----------------------Verificar Barbero----------------------------------------------------*/
    const barbero = await this.barberoRepository.findOne({
      where: { idBarbero: crearCita.idBarbero },
    });
    if (!barbero) {
      throw new Error('El barbero no existe');
    }
    /*-------------------------Verificar Cliente-------------------------------------------------*/
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente: crearCita.idCliente },
    });
    if (!cliente) {
      throw new Error('El cliente no existe');
    }
    /*----------------------Creacion de la nueva cita con las relaciones----------------------------------------------------*/
    const nuevaCita = this.citaRepository.create({
      fechaCita: crearCita.fechaCita,
      corte: corte,
      barbero: barbero,
      cliente: cliente,
    });
    return await this.citaRepository.save(nuevaCita);
  }
  async listarCita() {
    return this.citaRepository.find({
      relations: ['corte', 'barbero', 'cliente'],
    });
  }
  async encontrarCitaById(idCi: number) {
    const cita = await this.citaRepository.findOne({
      where: { idCita: idCi },
      relations: ['barbero', 'corte', 'cliente'],
    });
    if (!cita) {
      throw new Error('Esta cita no existe');
    }
    return cita;
  }
  async actualizarCita(idC: number, data: actualizarCitaDto) {
    const cita = await this.citaRepository.findOne({
      where: {
        idCita: idC,
      },
      relations: ['barbero', 'corte', 'cliente'],
    });
    if (!cita) {
      throw new Error(`nUMERO DE IDE DE CITA ${idC} NO ENCONTRADO O NO EXISTE`);
    }
    cita.fechaCita = data.fechaCita || cita.fechaCita;
    if (data.idCliente) {
      const cliente = await this.clienteRepository.findOne({
        where: { idCliente: data.idCliente },
      });
      if (!cliente) {
        throw new Error('cliente no encontrado');
      }
      cita.cliente = cliente;
    }
    if (data.idBarbero) {
      const barbero = await this.barberoRepository.findOne({
        where: { idBarbero: data.idBarbero },
      });
      if (!barbero) {
        throw new Error(' no encontrado');
      }
      cita.barbero = barbero;
    }
    if (data.idCorte) {
      const corte = await this.corteRepository.findOne({
        where: { idCorte: data.idCorte },
      });
      if (!corte) {
        throw new Error('cliente no encontrado');
      }
      cita.corte = corte;
    }
    const citaActualizada = await this.citaRepository.save(cita);
    return {
      mensaje: `a cita con numero ${idC} se ha actualizado correctamente`,
      citaActualizada,
    };
  }
  async eliminarCita(idCita: number) {
    const cita = await this.citaRepository.findOne({
      where: { idCita: idCita },
      relations: ['barbero', 'corte', 'cliente'],
    });
    if (!cita) {
      throw new Error(`ID de cita num ${idCita} no encontrado`);
    }
    const eliminarCita = await this.citaRepository.remove(cita);
    return {
      mensaje: `la cita con numero de id ${idCita}, fue eliminada`,
      eliminarCita,
    };
  }
}
