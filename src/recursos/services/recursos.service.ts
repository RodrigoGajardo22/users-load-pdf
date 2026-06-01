import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recurso } from '../../unidades/entities/recurso.entity';
import { UnidadesService } from '../../unidades/services/unidades.service';
import { CreateRecursoDto } from '../dto/create-recurso.dto';
import { CreateRecursoLinkDto } from '../dto/create-recurso-link.dto';
import { UpdateRecursoDto } from '../dto/update-recurso.dto';

@Injectable()
export class RecursosService {
  constructor(
    @InjectRepository(Recurso)
    private readonly recursoRepository: Repository<Recurso>,
    private readonly unidadesService: UnidadesService,
  ) {}

  private async resolveUnidad(unidadId?: string) {
    if (unidadId) {
      return { id: unidadId };
    }
    const general = await this.unidadesService.ensureGeneralExists();
    return { id: general.id };
  }

  async create(dto: CreateRecursoDto, autorId: string): Promise<Recurso> {
    const unidad = await this.resolveUnidad(dto.unidadId);
    const recurso = this.recursoRepository.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      tipo: dto.tipo,
      url: dto.url,
      unidad,
      autor: { id: autorId },
    });
    return this.recursoRepository.save(recurso);
  }

  async createLink(
    dto: CreateRecursoLinkDto,
    autorId: string,
  ): Promise<Recurso> {
    const unidad = await this.resolveUnidad(dto.unidadId);
    const recurso = this.recursoRepository.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      tipo: dto.tipo,
      url: dto.url,
      unidad,
      autor: { id: autorId },
    });
    return this.recursoRepository.save(recurso);
  }

  async findAll(authenticated = false): Promise<Recurso[]> {
    const query = this.recursoRepository
      .createQueryBuilder('recurso')
      .leftJoinAndSelect('recurso.unidad', 'unidad')
      .leftJoinAndSelect('recurso.autor', 'autor')
      .orderBy('recurso.created_at', 'DESC');

    if (!authenticated) {
      query.where('unidad.titulo = :titulo', { titulo: 'General' });
    }

    return query.getMany();
  }

  async findOne(id: string, authenticated = false): Promise<Recurso> {
    const query = this.recursoRepository
      .createQueryBuilder('recurso')
      .leftJoinAndSelect('recurso.unidad', 'unidad')
      .leftJoinAndSelect('recurso.autor', 'autor')
      .where('recurso.id = :id', { id });

    if (!authenticated) {
      query.andWhere('unidad.titulo = :titulo', { titulo: 'General' });
    }

    const recurso = await query.getOne();
    if (!recurso) {
      throw new NotFoundException(`Recurso ${id} no encontrado`);
    }
    return recurso;
  }

  async update(id: string, dto: UpdateRecursoDto): Promise<Recurso> {
    const recurso = await this.findOne(id);
    const data: Record<string, unknown> = { ...dto };
    if (dto.unidadId) {
      data.unidad = { id: dto.unidadId };
    }
    delete data.unidadId;
    Object.assign(recurso, data);
    return this.recursoRepository.save(recurso);
  }

  async remove(id: string): Promise<void> {
    const recurso = await this.findOne(id);
    await this.recursoRepository.remove(recurso);
  }
}
