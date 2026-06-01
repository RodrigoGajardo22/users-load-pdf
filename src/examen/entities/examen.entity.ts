import { BaseEntity } from '../../config/base.entity';
import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Unidad } from '../../unidades/entities/unidad.entity';
import { Pregunta } from './pregunta.entity';

@Entity('examenes')
export class Examen extends BaseEntity {
  @Column()
  titulo: string;

  @Column({ nullable: true })
  descripcion?: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 70 })
  notaMinima: number;

  @ManyToOne(() => Unidad)
  @JoinColumn({ name: 'unidad_id' })
  unidad: Unidad;

  @OneToMany(() => Pregunta, (pregunta) => pregunta.examen, { cascade: true })
  preguntas: Pregunta[];
}
