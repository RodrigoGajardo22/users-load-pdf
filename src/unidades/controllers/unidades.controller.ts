import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { UnidadesService } from '../services/unidades.service';
import { CreateUnidadDto } from '../dto/create-unidad.dto';
import { UpdateUnidadDto } from '../dto/update-unidad.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { ROLES } from '../../contants/roles';

@Controller('unidades')
export class UnidadesController {
  constructor(private readonly unidadesService: UnidadesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  create(@Body() dto: CreateUnidadDto) {
    return this.unidadesService.create(dto);
  }

  @Get()
  findAll() {
    return this.unidadesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.unidadesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateUnidadDto) {
    return this.unidadesService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  remove(@Param('id') id: string) {
    return this.unidadesService.remove(id);
  }
}
