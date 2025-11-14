import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { citaEntity } from '../../cita/citaEntity/citaEntity';

@Entity('cliente')
export class clienteEntity {
  @PrimaryGeneratedColumn()
  idCliente: number;
  @Column('varchar', { length: 20 })
  dniCliente: string;
  @Column()
  nombreCliente: string;

  @OneToMany(() => citaEntity, (cita) => cita.cliente)
  citas: citaEntity[];
}
