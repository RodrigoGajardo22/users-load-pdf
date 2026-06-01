import { BaseEntity } from '../../config/base.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/users.entity';
import { Examen } from './examen.entity';

@Entity('intentos_examen')
export class IntentoExamen extends BaseEntity {
  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Examen)
  @JoinColumn({ name: 'examen_id' })
  examen: Examen;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  nota: number;

  @Column({ default: false })
  aprobado: boolean;

  @Column({ type: 'int', default: 0 })
  totalPreguntas: number;

  @Column({ type: 'int', default: 0 })
  correctas: number;
}
