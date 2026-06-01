import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExamenSchema1771820963824 implements MigrationInterface {
  name = 'ExamenSchema1771820963824';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "examenes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "titulo" character varying NOT NULL, "descripcion" character varying, "nota_minima" numeric(5,2) NOT NULL DEFAULT '70', "unidad_id" uuid, CONSTRAINT "PK_examenes" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "preguntas" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "texto" character varying NOT NULL, "examen_id" uuid, CONSTRAINT "PK_preguntas" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "opciones" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "texto" character varying NOT NULL, "es_correcta" boolean NOT NULL DEFAULT false, "pregunta_id" uuid, CONSTRAINT "PK_opciones" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "intentos_examen" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "nota" numeric(5,2) NOT NULL, "aprobado" boolean NOT NULL DEFAULT false, "total_preguntas" integer NOT NULL DEFAULT '0', "correctas" integer NOT NULL DEFAULT '0', "user_id" uuid, "examen_id" uuid, CONSTRAINT "PK_intentos_examen" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "respuestas_usuario" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "intento_id" uuid, "pregunta_id" uuid, "opcion_id" uuid, CONSTRAINT "PK_respuestas_usuario" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "examenes" ADD CONSTRAINT "FK_examenes_unidad" FOREIGN KEY ("unidad_id") REFERENCES "unidades"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "preguntas" ADD CONSTRAINT "FK_preguntas_examen" FOREIGN KEY ("examen_id") REFERENCES "examenes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "opciones" ADD CONSTRAINT "FK_opciones_pregunta" FOREIGN KEY ("pregunta_id") REFERENCES "preguntas"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "intentos_examen" ADD CONSTRAINT "FK_intentos_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "intentos_examen" ADD CONSTRAINT "FK_intentos_examen" FOREIGN KEY ("examen_id") REFERENCES "examenes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" ADD CONSTRAINT "FK_respuestas_intento" FOREIGN KEY ("intento_id") REFERENCES "intentos_examen"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" ADD CONSTRAINT "FK_respuestas_pregunta" FOREIGN KEY ("pregunta_id") REFERENCES "preguntas"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" ADD CONSTRAINT "FK_respuestas_opcion" FOREIGN KEY ("opcion_id") REFERENCES "opciones"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" DROP CONSTRAINT "FK_respuestas_opcion"`,
    );
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" DROP CONSTRAINT "FK_respuestas_pregunta"`,
    );
    await queryRunner.query(
      `ALTER TABLE "respuestas_usuario" DROP CONSTRAINT "FK_respuestas_intento"`,
    );
    await queryRunner.query(
      `ALTER TABLE "intentos_examen" DROP CONSTRAINT "FK_intentos_examen"`,
    );
    await queryRunner.query(
      `ALTER TABLE "intentos_examen" DROP CONSTRAINT "FK_intentos_user"`,
    );
    await queryRunner.query(
      `ALTER TABLE "opciones" DROP CONSTRAINT "FK_opciones_pregunta"`,
    );
    await queryRunner.query(
      `ALTER TABLE "preguntas" DROP CONSTRAINT "FK_preguntas_examen"`,
    );
    await queryRunner.query(
      `ALTER TABLE "examenes" DROP CONSTRAINT "FK_examenes_unidad"`,
    );
    await queryRunner.query(`DROP TABLE "respuestas_usuario"`);
    await queryRunner.query(`DROP TABLE "intentos_examen"`);
    await queryRunner.query(`DROP TABLE "opciones"`);
    await queryRunner.query(`DROP TABLE "preguntas"`);
    await queryRunner.query(`DROP TABLE "examenes"`);
  }
}
