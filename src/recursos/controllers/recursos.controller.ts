import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import type { Request } from 'express';
import { RecursosService } from '../services/recursos.service';
import { CreateRecursoDto } from '../dto/create-recurso.dto';
import { CreateRecursoLinkDto } from '../dto/create-recurso-link.dto';
import { UpdateRecursoDto } from '../dto/update-recurso.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../../auth/guards/optional-jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import { ROLES } from '../../contants/roles';

interface RequestWithUser extends Request {
  user?: { id: string; role: string };
}

@Controller('recursos')
export class RecursosController {
  constructor(private readonly recursosService: RecursosService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, _file, cb) => {
          const body = req.body as { unidadNombre?: string };
          const unidadNombre = body.unidadNombre || 'Sin-Unidad';
          const uploadPath = join(process.cwd(), 'EstudiosPdf', unidadNombre);
          if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
          }
          cb(null, uploadPath);
        },
        filename: (_req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async uploadFile(
    @Req() req: RequestWithUser,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateRecursoDto,
  ) {
    if (!file) {
      throw new HttpException('Archivo no encontrado', HttpStatus.BAD_REQUEST);
    }
    return this.recursosService.create(
      { ...dto, url: file.path },
      req.user!.id,
    );
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  createLink(@Req() req: RequestWithUser, @Body() dto: CreateRecursoLinkDto) {
    return this.recursosService.createLink(dto, req.user!.id);
  }

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  findAll(@Req() req: RequestWithUser) {
    const authenticated = !!req.user;
    return this.recursosService.findAll(authenticated);
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  findOne(@Param('id') id: string, @Req() req: RequestWithUser) {
    const authenticated = !!req.user;
    return this.recursosService.findOne(id, authenticated);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateRecursoDto) {
    return this.recursosService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(ROLES.ADMIN, ROLES.PARCIAL_ADMIN)
  remove(@Param('id') id: string) {
    return this.recursosService.remove(id);
  }
}
