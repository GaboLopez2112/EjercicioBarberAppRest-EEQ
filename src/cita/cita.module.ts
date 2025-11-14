import { Module } from '@nestjs/common';
import { CitaService } from './cita.service';
import { CitaController } from './cita.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { citaEntity } from './citaEntity/citaEntity';
import { corteEntity } from '../corte/corteEntity/corteEntity';
import { barberoEntity } from '../barbero/barberoEntity/barberoEntity';
import { clienteEntity } from '../cliente/clienteEntity/clienteEntity';

@Module({
  providers: [CitaService],
  controllers: [CitaController],
  imports: [
    TypeOrmModule.forFeature([
      citaEntity,
      corteEntity,
      barberoEntity,
      clienteEntity,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class CitaModule {}
