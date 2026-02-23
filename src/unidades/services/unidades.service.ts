import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unidad } from '../entities/unidad.entity';
import { CreateUnidadDto } from '../dto/create-unidad.dto';

@Injectable()
export class UnidadesService {
  constructor(
    @InjectRepository(Unidad)
    private readonly unidadRepository: Repository<Unidad>,
  ) {}

  // Este nombre debe coincidir con el del controlador
  async create(createUnidadDto: CreateUnidadDto): Promise<Unidad> {
    const nuevaUnidad = this.unidadRepository.create(createUnidadDto);
    return await this.unidadRepository.save(nuevaUnidad);
  }

  // Este nombre debe coincidir con el del controlador
  async findAll(): Promise<Unidad[]> {
    return await this.unidadRepository.find({
      relations: ['recursos'], // Trae los PDFs vinculados
    });
  }
}