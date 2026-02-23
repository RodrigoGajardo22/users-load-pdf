import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecursosService } from './services/recursos.service';
import { RecursosController } from './controllers/recursos.controller'; // <-- Importar
import { Recurso } from '../unidades/entities/recurso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Recurso])],
  controllers: [RecursosController], // <-- ¡Asegúrate de que esté aquí!
  providers: [RecursosService],
})
export class RecursosModule {}