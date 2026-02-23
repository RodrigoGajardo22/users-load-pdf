import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recurso } from '../../unidades/entities/recurso.entity';
import { CreateRecursoDto } from '../dto/create-recurso.dto';

@Injectable()
export class RecursosService {
  constructor(
    @InjectRepository(Recurso)
    private readonly recursoRepository: Repository<Recurso>,
  ) {}

  async create(createRecursoDto: CreateRecursoDto): Promise<Recurso> {
    // Creamos la instancia vinculando los IDs de autor y unidad
    const nuevoRecurso = this.recursoRepository.create({
      nombre: createRecursoDto.nombre,
      tipo: createRecursoDto.tipo,
      url: createRecursoDto.url,
      autor: { id: createRecursoDto.autorId } as any,
      unidad: { id: createRecursoDto.unidadId } as any,
    });

    return await this.recursoRepository.save(nuevoRecurso);
  }
}