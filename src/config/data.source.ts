
import { ConfigModule, ConfigService } from "@nestjs/config";
import { DataSource, DataSourceOptions } from "typeorm";
import {SnakeNamingStrategy} from "typeorm-naming-strategies";


ConfigModule.forRoot({

      envFilePath:`.${process.env.NODE_ENV}.env`,
});

const configService = new ConfigService();

export const DataSourceConfig: DataSourceOptions = {
  type: "postgres",
  host: configService.get('DB_HOST') || 'localhost', // Agregamos fallback
  port: Number(configService.get('DB_PORT')) || 5432,
  username: configService.get('DB_USER') || 'user', // Coincide con tu Docker
  password: configService.get('DB_PASSWORD') || 'password123',
  database: configService.get('DB_NAME') || 'mydatabase',
  namingStrategy: new SnakeNamingStrategy(),
  // synchronize: true, // Cámbialo a true para levantar las tablas por primera vez
  synchronize: false, 
  logging: true, // Actívalo en local para ver si las tablas se crean bien
  entities: [__dirname + "/../**/*.entity{.ts,.js}"],
  migrations: [__dirname + "/../migrations/*{.ts,.js}"],
  migrationsRun: true,
}

export const AppDS = new DataSource(DataSourceConfig);