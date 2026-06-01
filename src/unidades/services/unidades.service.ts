import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unidad } from '../entities/unidad.entity';
import { CreateUnidadDto } from '../dto/create-unidad.dto';
import { UpdateUnidadDto } from '../dto/update-unidad.dto';

@Injectable()
export class UnidadesService {
  constructor(
    @InjectRepository(Unidad)
    private readonly unidadRepository: Repository<Unidad>,
  ) {}

  private async getNextOrden(): Promise<number> {
    const max = await this.unidadRepository.maximum('orden');
    return (max ?? 0) + 1;
  }

  async ensureGeneralExists(): Promise<Unidad> {
    let general = await this.unidadRepository.findOne({
      where: { titulo: 'General' },
    });
    if (!general) {
      general = this.unidadRepository.create({
        titulo: 'General',
        descripcion: 'Unidad por defecto',
        orden: 0,
      });
      general = await this.unidadRepository.save(general);
    }
    return general;
  }

  async create(dto: CreateUnidadDto): Promise<Unidad> {
    const unidad = this.unidadRepository.create({
      ...dto,
      orden: dto.orden ?? (await this.getNextOrden()),
    });
    return this.unidadRepository.save(unidad);
  }

  async findAll(): Promise<Unidad[]> {
    return this.unidadRepository.find({
      relations: ['recursos'],
      order: { orden: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Unidad> {
    const unidad = await this.unidadRepository.findOne({
      where: { id },
      relations: ['recursos'],
    });
    if (!unidad) {
      throw new NotFoundException(`Unidad ${id} no encontrada`);
    }
    return unidad;
  }

  async update(id: string, dto: UpdateUnidadDto): Promise<Unidad> {
    const unidad = await this.findOne(id);
    Object.assign(unidad, dto);
    return this.unidadRepository.save(unidad);
  }

  async remove(id: string): Promise<void> {
    const unidad = await this.findOne(id);
    if (unidad.titulo === 'General') {
      throw new NotFoundException('No se puede eliminar la unidad General');
    }
    await this.unidadRepository.remove(unidad);
  }
}
