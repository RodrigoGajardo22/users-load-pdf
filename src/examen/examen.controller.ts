import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { ExamenService } from './examen.service';
import { CreateExamenDto } from './dto/create-examen.dto';
import { UpdateExamenDto } from './dto/update-examen.dto';
import { CreatePreguntaDto } from './dto/create-pregunta.dto';
import { IntentarExamenDto } from './dto/intentar-examen.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { ROLES } from '../contants/roles';

interface RequestWithUser extends Request {
  user?: { id: string; role: string };
}

@Controller('examenes')
export class ExamenController {
  constructor(private readonly examenService: ExamenService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  create(@Body() dto: CreateExamenDto) {
    return this.examenService.create(dto);
  }

  @Get()
  findAll() {
    return this.examenService.findAll();
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  findOne(@Param('id') id: string, @Req() req: RequestWithUser) {
    const verCorrectas =
      req.user?.role === ROLES.ADMIN || req.user?.role === ROLES.PARCIAL_ADMIN;
    return this.examenService.findOne(id, verCorrectas);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateExamenDto) {
    return this.examenService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  remove(@Param('id') id: string) {
    return this.examenService.remove(id);
  }

  @Post('preguntas')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  crearPregunta(@Body() dto: CreatePreguntaDto) {
    return this.examenService.crearPregunta(dto);
  }

  @Post(':id/intentar')
  @UseGuards(JwtAuthGuard)
  intentar(
    @Param('id') id: string,
    @Req() req: RequestWithUser,
    @Body() dto: IntentarExamenDto,
  ) {
    return this.examenService.intentar(id, req.user!.id, dto);
  }

  @Get(':id/mis-intentos')
  @UseGuards(JwtAuthGuard)
  misIntentos(@Param('id') id: string, @Req() req: RequestWithUser) {
    return this.examenService.misIntentos(id, req.user!.id);
  }
}
