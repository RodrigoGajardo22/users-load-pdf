import { BaseEntity } from 'src/config/base.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/users.entity';
import { Unidad } from './unidad.entity';

@Entity('recursos')
export class Recurso extends BaseEntity {
  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion?: string;

  @Column({ type: 'enum', enum: ['pdf', 'youtube', 'spotify'] })
  tipo: string;

  @Column()
  url: string;

  @ManyToOne(() => User, (user) => user.recursosCargados)
  @JoinColumn({ name: 'autorId' })
  autor: User;

  @ManyToOne(() => Unidad, (unidad) => unidad.recursos, { onDelete: 'CASCADE' })
  unidad: Unidad;
}
