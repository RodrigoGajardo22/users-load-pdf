import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Examen } from './entities/examen.entity';
import { Pregunta } from './entities/pregunta.entity';
import { Opcion } from './entities/opcion.entity';
import { IntentoExamen } from './entities/intento-examen.entity';
import { RespuestaUsuario } from './entities/respuesta-usuario.entity';
import { CreateExamenDto } from './dto/create-examen.dto';
import { UpdateExamenDto } from './dto/update-examen.dto';
import { CreatePreguntaDto } from './dto/create-pregunta.dto';
import { IntentarExamenDto } from './dto/intentar-examen.dto';

@Injectable()
export class ExamenService {
  constructor(
    @InjectRepository(Examen)
    private readonly examenRepository: Repository<Examen>,
    @InjectRepository(Pregunta)
    private readonly preguntaRepository: Repository<Pregunta>,
    @InjectRepository(Opcion)
    private readonly opcionRepository: Repository<Opcion>,
    @InjectRepository(IntentoExamen)
    private readonly intentoRepository: Repository<IntentoExamen>,
    @InjectRepository(RespuestaUsuario)
    private readonly respuestaRepository: Repository<RespuestaUsuario>,
  ) {}

  async create(dto: CreateExamenDto): Promise<Examen> {
    const examen = this.examenRepository.create({
      titulo: dto.titulo,
      descripcion: dto.descripcion,
      notaMinima: dto.notaMinima,
      unidad: { id: dto.unidadId },
    });
    return this.examenRepository.save(examen);
  }

  async findAll(): Promise<Examen[]> {
    return this.examenRepository.find({ relations: ['unidad'] });
  }

  async findOne(id: string, verCorrectas = false): Promise<Examen> {
    const examen = await this.examenRepository.findOne({
      where: { id },
      relations: ['unidad', 'preguntas', 'preguntas.opciones'],
    });
    if (!examen) {
      throw new NotFoundException(`Examen ${id} no encontrado`);
    }
    if (!verCorrectas) {
      examen.preguntas = examen.preguntas.map((p) => ({
        ...p,
        opciones: p.opciones.map((o) => ({
          id: o.id,
          texto: o.texto,
          createdAt: o.createdAt,
          updatedAt: o.updatedAt,
        })),
      })) as Pregunta[];
    }
    return examen;
  }

  async update(id: string, dto: UpdateExamenDto): Promise<Examen> {
    const examen = await this.examenRepository.findOne({ where: { id } });
    if (!examen) {
      throw new NotFoundException(`Examen ${id} no encontrado`);
    }
    const data: Record<string, any> = { ...dto };
    if (dto.unidadId) {
      data.unidad = { id: dto.unidadId };
    }
    delete data.unidadId;
    Object.assign(examen, data);
    return this.examenRepository.save(examen);
  }

  async remove(id: string): Promise<void> {
    const examen = await this.examenRepository.findOne({ where: { id } });
    if (!examen) {
      throw new NotFoundException(`Examen ${id} no encontrado`);
    }
    await this.examenRepository.remove(examen);
  }

  async crearPregunta(dto: CreatePreguntaDto): Promise<Pregunta> {
    const examen = await this.examenRepository.findOne({
      where: { id: dto.examenId },
    });
    if (!examen) {
      throw new NotFoundException(`Examen ${dto.examenId} no encontrado`);
    }
    const pregunta = this.preguntaRepository.create({
      texto: dto.texto,
      examen: { id: dto.examenId },
      opciones: dto.opciones.map((o) =>
        this.opcionRepository.create({
          texto: o.texto,
          esCorrecta: o.esCorrecta,
        }),
      ),
    });
    return this.preguntaRepository.save(pregunta);
  }

  async intentar(
    examenId: string,
    userId: string,
    dto: IntentarExamenDto,
  ): Promise<IntentoExamen> {
    const examen = await this.examenRepository.findOne({
      where: { id: examenId },
      relations: ['preguntas', 'preguntas.opciones'],
    });
    if (!examen) {
      throw new NotFoundException(`Examen ${examenId} no encontrado`);
    }

    let correctas = 0;
    const totalPreguntas = examen.preguntas.length;

    for (const r of dto.respuestas) {
      const pregunta = examen.preguntas.find((p) => p.id === r.preguntaId);
      if (!pregunta) continue;

      const opcion = pregunta.opciones.find((o) => o.id === r.opcionId);
      if (!opcion) continue;

      if (opcion.esCorrecta) correctas++;
    }

    const nota = totalPreguntas > 0 ? (correctas / totalPreguntas) * 100 : 0;
    const aprobado = nota >= Number(examen.notaMinima);

    const intento = this.intentoRepository.create({
      user: { id: userId },
      examen: { id: examenId },
      nota,
      aprobado,
      totalPreguntas,
      correctas,
    });
    const saved = await this.intentoRepository.save(intento);

    for (const r of dto.respuestas) {
      const respuesta = this.respuestaRepository.create({
        intento: { id: saved.id },
        pregunta: { id: r.preguntaId },
        opcion: { id: r.opcionId },
      });
      await this.respuestaRepository.save(respuesta);
    }

    return this.intentoRepository.findOne({
      where: { id: saved.id },
      relations: ['examen'],
    }) as Promise<IntentoExamen>;
  }

  async misIntentos(
    examenId: string,
    userId: string,
  ): Promise<IntentoExamen[]> {
    return this.intentoRepository.find({
      where: { examen: { id: examenId }, user: { id: userId } },
      relations: ['examen'],
      order: { createdAt: 'DESC' },
    });
  }
}
