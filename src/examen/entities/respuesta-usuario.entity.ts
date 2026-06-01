import { BaseEntity } from '../../config/base.entity';
import { Entity, ManyToOne, JoinColumn } from 'typeorm';
import { IntentoExamen } from './intento-examen.entity';
import { Pregunta } from './pregunta.entity';
import { Opcion } from './opcion.entity';

@Entity('respuestas_usuario')
export class RespuestaUsuario extends BaseEntity {
  @ManyToOne(() => IntentoExamen, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'intento_id' })
  intento: IntentoExamen;

  @ManyToOne(() => Pregunta)
  @JoinColumn({ name: 'pregunta_id' })
  pregunta: Pregunta;

  @ManyToOne(() => Opcion)
  @JoinColumn({ name: 'opcion_id' })
  opcion: Opcion;
}
