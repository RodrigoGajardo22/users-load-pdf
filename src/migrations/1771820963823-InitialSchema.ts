import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1771820963823 implements MigrationInterface {
  name = 'InitialSchema1771820963823';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "unidades" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "titulo" character varying NOT NULL, "descripcion" character varying, "orden" integer NOT NULL, CONSTRAINT "PK_3e728a664b48bbd90a355065233" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."recursos_tipo_enum" AS ENUM('pdf', 'youtube', 'spotify')`,
    );
    await queryRunner.query(
      `CREATE TABLE "recursos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "nombre" character varying NOT NULL, "descripcion" character varying, "tipo" "public"."recursos_tipo_enum" NOT NULL, "url" character varying NOT NULL, "autorId" uuid, "unidad_id" uuid, CONSTRAINT "PK_5a0d9a8e3adc0a5c2961159930a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."users_role_enum" AS ENUM('admin', 'parcial_admin', 'basic')`,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "email" character varying NOT NULL, "password" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'user', CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "recursos" ADD CONSTRAINT "FK_b287e479dd6fbdbfda1812bf6df" FOREIGN KEY ("autorId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "recursos" ADD CONSTRAINT "FK_903a6ed14ef0a73c23d5e4767bf" FOREIGN KEY ("unidad_id") REFERENCES "unidades"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "recursos" DROP CONSTRAINT "FK_903a6ed14ef0a73c23d5e4767bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "recursos" DROP CONSTRAINT "FK_b287e479dd6fbdbfda1812bf6df"`,
    );
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
    await queryRunner.query(`DROP TABLE "recursos"`);
    await queryRunner.query(`DROP TYPE "public"."recursos_tipo_enum"`);
    await queryRunner.query(`DROP TABLE "unidades"`);
  }
}
