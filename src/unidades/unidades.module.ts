import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; //
import { UnidadesService } from './services/unidades.service';
import { UnidadesController } from './controllers/unidades.controller';
import { Unidad } from './entities/unidad.entity'; //


@Module({
  // Esta es la línea que falta:
  imports: [TypeOrmModule.forFeature([Unidad])], 
  providers: [UnidadesService],
  controllers: [UnidadesController],
  exports: [UnidadesService],
})
export class UnidadesModule {}
