import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { citaEntity } from '../../cita/citaEntity/citaEntity';

@Entity('barbero')
export class barberoEntity {
  @PrimaryGeneratedColumn()
  idBarbero: number;

  @Column('varchar', { length: 20 })
  dniBarbero: string;

  @Column('varchar', { length: 20 })
  nombreBarbero: string;

  @OneToMany(() => citaEntity, (cita) => cita.barbero)
  citas: citaEntity[];
}
