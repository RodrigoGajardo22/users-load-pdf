import { 
  Controller, Post, Body, UploadedFile, UseInterceptors, HttpException, HttpStatus 
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { RecursosService } from '../services/recursos.service';
import { CreateRecursoDto } from '../dto/create-recurso.dto';

@Controller('recursos')
export class RecursosController {
  constructor(private readonly recursosService: RecursosService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: (req, file, cb) => {
        // Obtenemos el nombre de la unidad desde el body para crear la carpeta
        const unidadNombre = req.body.unidadNombre || 'Sin-Unidad';
        const uploadPath = join(process.cwd(), 'EstudiosPdf', unidadNombre);

        // Crear la carpeta si no existe
        if (!existsSync(uploadPath)) {
          mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
      },
      filename: (req, file, cb) => {
        // Nombre único: timestamp + extensión original
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
      },
    }),
  }))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() createRecursoDto: CreateRecursoDto,
  ) {
    if (!file) {
      throw new HttpException('Archivo no encontrado', HttpStatus.BAD_REQUEST);
    }

    // Guardamos la ruta del archivo en el campo 'url' de la base de datos
    const fullDto = {
      ...createRecursoDto,
      url: file.path, // Aquí guardamos la ubicación física
    };

    return await this.recursosService.create(fullDto);
  }
}