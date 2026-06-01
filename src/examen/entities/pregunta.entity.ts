import { BaseEntity } from '../../config/base.entity';
import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Examen } from './examen.entity';
import { Opcion } from './opcion.entity';

@Entity('preguntas')
export class Pregunta extends BaseEntity {
  @Column()
  texto: string;

  @ManyToOne(() => Examen, (examen) => examen.preguntas, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'examen_id' })
  examen: Examen;

  @OneToMany(() => Opcion, (opcion) => opcion.pregunta, { cascade: true })
  opciones: Opcion[];
}
