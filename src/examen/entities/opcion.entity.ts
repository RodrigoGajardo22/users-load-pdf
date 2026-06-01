import { BaseEntity } from '../../config/base.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Pregunta } from './pregunta.entity';

@Entity('opciones')
export class Opcion extends BaseEntity {
  @Column()
  texto: string;

  @Column({ default: false })
  esCorrecta: boolean;

  @ManyToOne(() => Pregunta, (pregunta) => pregunta.opciones, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'pregunta_id' })
  pregunta: Pregunta;
}
