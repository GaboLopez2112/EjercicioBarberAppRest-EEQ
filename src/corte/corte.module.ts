import { Module } from '@nestjs/common';
import { CorteController } from './corte.controller';
import { CorteService } from './corte.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { corteEntity } from './corteEntity/corteEntity';

@Module({
  controllers: [CorteController],
  providers: [CorteService],
  imports: [TypeOrmModule.forFeature([corteEntity])],
  exports: [TypeOrmModule],
})
export class CorteModule {}
