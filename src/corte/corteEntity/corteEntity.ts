import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { citaEntity } from '../../cita/citaEntity/citaEntity';

@Entity('corte')
export class corteEntity {
  @PrimaryGeneratedColumn()
  idCorte: number;
  @Column()
  nombreCorte: string;
  @Column()
  detalleCorte: string;
  @OneToMany(() => citaEntity, (cita) => cita.corte)
  citas: citaEntity[];
}
