/*import { BadRequestException, Injectable } from '@nestjs/common';*/
import { InjectRepository } from '@nestjs/typeorm';
import { barberoEntity } from './barberoEntity/barberoEntity';
import { Repository } from 'typeorm';
import { crearBarberoDto } from './BarberoDto/barberoDto';
import { Injectable } from '@nestjs/common';
import { actualizarBarberoDto } from './BarberoDto/actualizarBarberoDto';

@Injectable()
export class barberoService {
  constructor(
    @InjectRepository(barberoEntity)
    private barberoRepository: Repository<barberoEntity>,
  ) {}
  async crearBarbero(nuevoBarbero: crearBarberoDto): Promise<barberoEntity> {
    const barbero = this.barberoRepository.create(nuevoBarbero);
    /*if (typeof nuevoBarbero.dniBarbero == 'string') {
      throw new BadRequestException('no se puede incluir letras en el dni ');
    }*/
    return await this.barberoRepository.save(barbero);
  }
  async listarBarbero() {
    return this.barberoRepository.find();
  }
  async barberoById(idB: number) {
    const barbero = await this.barberoRepository.findOne({
      where: { idBarbero: idB },
    });
    if (!barbero) {
      throw new Error(`ID ${idB} de barbero no encontrado `);
    }
    return barbero;
  }
  async actualizarBarbero(idB: number, data: actualizarBarberoDto) {
    const barbero = await this.barberoRepository.findOne({
      where: { idBarbero: idB },
    });
    if (!barbero) {
      throw new Error(`error numero de barbero con ID ${idB} no existe`);
    }
    barbero.dniBarbero = data.dniBarbero || barbero.dniBarbero;
    barbero.nombreBarbero = data.nombreBarbero || barbero.nombreBarbero;
    const barberoActualizado = await this.barberoRepository.save(barbero);
    return {
      mensaje: `Peronsona con id ${idB} actualizada`,
      barberoActualizado,
    };
  }
  async eliminarBarbero(idB: number) {
    const barbero = await this.barberoRepository.findOne({
      where: {
        idBarbero: idB,
      },
    });
    if (!barbero) {
      throw new Error(`Este Id no existe ${idB}`);
    }
    await this.barberoRepository.remove(barbero);
    return {
      mesanje: `barbero Eliminado ${idB}`,
      barberoEliminado: barbero,
    };
  }
}
