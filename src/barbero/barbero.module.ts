import { Module } from '@nestjs/common';
import { barberoService } from './barbero.service';
import { BarberoController } from './barbero.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { barberoEntity } from './barberoEntity/barberoEntity';

@Module({
  providers: [barberoService],
  controllers: [BarberoController],
  imports: [TypeOrmModule.forFeature([barberoEntity])],
  exports: [TypeOrmModule],
})
export class BarberoModule {}
