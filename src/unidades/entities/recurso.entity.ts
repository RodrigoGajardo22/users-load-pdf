import { BaseEntity } from "src/config/base.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { User } from "../../users/entities/users.entity";
import { Unidad } from "./unidad.entity";

@Entity('recursos')
export class Recurso extends BaseEntity{
  @Column()
  nombre: string;

  @Column({ type: 'enum', enum: ['pdf', 'video'] })
  tipo: string;

  @Column()
  url: string; // URL de S3 o YouTube

  // Relación: El ÚNICO admin que lo gestiona
  @ManyToOne(() => User, (user) => user.recursosCargados)
  @JoinColumn({ name: 'autorId' })
  autor: User;

  // Relación: A qué unidad pertenece
  @ManyToOne(() => Unidad, (unidad) => unidad.recursos, { onDelete: 'CASCADE' })
  unidad: Unidad;
}