import { Module } from '@nestjs/common';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { clienteEntity } from './clienteEntity/clienteEntity';

@Module({
  controllers: [ClienteController],
  providers: [ClienteService],
  imports: [TypeOrmModule.forFeature([clienteEntity])],
  exports: [TypeOrmModule],
})
export class ClienteModule {}
