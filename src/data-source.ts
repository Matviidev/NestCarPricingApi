import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { User } from './users/user.entity.js';
import { Report } from './reports/report.entity.js';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [User, Report],
  migrations: ['./dist/migrations/*.js'],
  synchronize: process.env.DB_SYNC === 'true',
  logging: process.env.NODE_ENV === 'development',
});
