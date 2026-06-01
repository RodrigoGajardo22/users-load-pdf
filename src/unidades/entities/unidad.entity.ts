import { BaseEntity } from 'src/config/base.entity';
import { Entity, Column, OneToMany } from 'typeorm';
import { Recurso } from './recurso.entity';

@Entity('unidades')
export class Unidad extends BaseEntity {
  @Column()
  titulo: string;

  @Column({ nullable: true })
  descripcion?: string;

  @Column({ type: 'int' })
  orden: number;

  @OneToMany(() => Recurso, (recurso) => recurso.unidad, { cascade: true })
  recursos: Recurso[];
}
