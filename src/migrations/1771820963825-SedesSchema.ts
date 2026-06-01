import { MigrationInterface, QueryRunner } from 'typeorm';

export class SedesSchema1771820963825 implements MigrationInterface {
  name = 'SedesSchema1771820963825';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "sedes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "ciudad" character varying NOT NULL, "direccion" character varying NOT NULL, "telefono" character varying NOT NULL, "contacto" character varying NOT NULL, CONSTRAINT "PK_sedes" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "sedes"`);
  }
}
