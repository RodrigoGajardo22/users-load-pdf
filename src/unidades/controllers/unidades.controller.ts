// src/unidades/controllers/unidades.controller.ts

import { Controller, Post, Get, Body } from '@nestjs/common';
import { UnidadesService } from '../services/unidades.service'; 
import { CreateUnidadDto } from '../dto/create-unidad.dto'; // <-- Esta ruta debe coincidir

@Controller('unidades')
export class UnidadesController {
  constructor(private readonly unidadesService: UnidadesService) {}

  @Post()
  async create(@Body() createUnidadDto: CreateUnidadDto) {
    return await this.unidadesService.create(createUnidadDto);
  }

  @Get()
  async findAll() {
    return await this.unidadesService.findAll();
  }
}