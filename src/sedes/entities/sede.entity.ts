import { BaseEntity } from '../../config/base.entity';
import { Entity, Column } from 'typeorm';

@Entity('sedes')
export class Sede extends BaseEntity {
  @Column()
  ciudad: string;

  @Column()
  direccion: string;

  @Column()
  telefono: string;

  @Column()
  contacto: string;
}
