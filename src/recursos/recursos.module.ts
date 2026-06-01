import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecursosService } from './services/recursos.service';
import { RecursosController } from './controllers/recursos.controller';
import { Recurso } from '../unidades/entities/recurso.entity';
import { UnidadesModule } from '../unidades/unidades.module';

@Module({
  imports: [TypeOrmModule.forFeature([Recurso]), UnidadesModule],
  controllers: [RecursosController],
  providers: [RecursosService],
})
export class RecursosModule {}
