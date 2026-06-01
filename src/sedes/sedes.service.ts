import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sede } from './entities/sede.entity';
import { CreateSedeDto } from './dto/create-sede.dto';
import { UpdateSedeDto } from './dto/update-sede.dto';

@Injectable()
export class SedesService {
  constructor(
    @InjectRepository(Sede)
    private readonly sedeRepository: Repository<Sede>,
  ) {}

  async create(dto: CreateSedeDto): Promise<Sede> {
    const sede = this.sedeRepository.create(dto);
    return this.sedeRepository.save(sede);
  }

  async findAll(): Promise<Sede[]> {
    return this.sedeRepository.find({ order: { ciudad: 'ASC' } });
  }

  async findOne(id: string): Promise<Sede> {
    const sede = await this.sedeRepository.findOne({ where: { id } });
    if (!sede) {
      throw new NotFoundException(`Sede ${id} no encontrada`);
    }
    return sede;
  }

  async update(id: string, dto: UpdateSedeDto): Promise<Sede> {
    const sede = await this.findOne(id);
    Object.assign(sede, dto);
    return this.sedeRepository.save(sede);
  }

  async remove(id: string): Promise<void> {
    const sede = await this.findOne(id);
    await this.sedeRepository.remove(sede);
  }
}
