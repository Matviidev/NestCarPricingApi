import { DataSource } from 'typeorm';
import { User } from './users/user.entity.js';
import { Report } from './reports/report.entity.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'password',
  database: 'car-api-db',
  entities: [User, Report],
  migrations: ['./src/migrations/*.ts'],
  synchronize: false,
  logging: true,
});
