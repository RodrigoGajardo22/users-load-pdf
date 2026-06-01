import { BaseEntity } from '../../config/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { Recurso } from '../../unidades/entities/recurso.entity';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column({ type: 'enum', enum: ['admin', 'user'], default: 'user' })
  role: string;

  // Relación: Recursos que este admin cargó
  @OneToMany(() => Recurso, (recurso) => recurso.autor)
  recursosCargados: Recurso[];
}
