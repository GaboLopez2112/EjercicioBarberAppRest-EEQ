import { Module } from '@nestjs/common';
import { ClienteModule } from './cliente/cliente.module';
import { BarberoModule } from './barbero/barbero.module';
import { CitaModule } from './cita/cita.module';
import { CorteModule } from './corte/corte.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'barberestcrud',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ClienteModule,
    BarberoModule,
    CitaModule,
    CorteModule,
  ],
})
export class AppModule {}
