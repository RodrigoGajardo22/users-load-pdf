import { Test, TestingModule } from '@nestjs/testing';
import { RecursosController } from './recursos.controller';
import { UnidadesController } from 'src/unidades/controllers/unidades.controller';

describe('RecursosController', () => {
  let controller: RecursosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecursosController, UnidadesController],
    }).compile();

    controller = module.get<RecursosController>(RecursosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
