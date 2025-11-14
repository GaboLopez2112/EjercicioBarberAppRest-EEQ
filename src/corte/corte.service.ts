import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { corteEntity } from './corteEntity/corteEntity';
import { Repository } from 'typeorm';
import { crearCorteDto } from './corteDto/corteDto';
import { actualizarCorteDto } from './corteDto/actualizarCorteDto';

@Injectable()
export class CorteService {
  constructor(
    @InjectRepository(corteEntity)
    private corteRepository: Repository<corteEntity>,
  ) {}
  async agregarCorte(nuevoCorte: crearCorteDto): Promise<corteEntity> {
    const corte = this.corteRepository.create(nuevoCorte);
    return await this.corteRepository.save(corte);
  }
  async listarCorte() {
    return this.corteRepository.find();
  }
  async listarCorteById(idC: number) {
    const corte = await this.corteRepository.findOne({
      where: { idCorte: idC },
    });
    if (!corte) {
      throw new Error(` esta variable ${idC} no existe`);
    }
    return corte;
  }
  async actualizarCorte(idCo: number, data: actualizarCorteDto) {
    const corte = await this.corteRepository.findOne({
      where: {
        idCorte: idCo,
      },
    });
    if (!corte) {
      throw new Error(
        `Este id de cita numero  ${idCo} no se ha encontrado o no existe `,
      );
    }
    corte.nombreCorte = data.nombreCorte || corte.nombreCorte;
    corte.detalleCorte = data.detalleCorte || corte.detalleCorte;
    const corteActualizado = await this.corteRepository.save(corte);
    return {
      mesanje: `corte con nunero de ID ${idCo} ha sido actualizado`,
      corteActualizado,
    };
  }
  async eliminarCorte(idCor: number) {
    const corte = await this.corteRepository.findOne({
      where: { idCorte: idCor },
    });
    if (!corte) {
      throw new Error(`El corte con ID ${idCor} no es correcto`);
    }
    const corteeliminado = await this.corteRepository.remove(corte);
    return {
      mesanje: `El corte con numero de id ${idCor} fue eliminado`,
      corteeliminado,
    };
  }
}
