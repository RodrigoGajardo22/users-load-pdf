import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExamenController } from './examen.controller';
import { ExamenService } from './examen.service';
import { Examen } from './entities/examen.entity';
import { Pregunta } from './entities/pregunta.entity';
import { Opcion } from './entities/opcion.entity';
import { IntentoExamen } from './entities/intento-examen.entity';
import { RespuestaUsuario } from './entities/respuesta-usuario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Examen,
      Pregunta,
      Opcion,
      IntentoExamen,
      RespuestaUsuario,
    ]),
  ],
  controllers: [ExamenController],
  providers: [ExamenService],
})
export class ExamenModule {}
