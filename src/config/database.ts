import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const dialect = (process.env.DB_DIALECT as any) || 'sqlite';

export const sequelize = new Sequelize({
  dialect,
  storage: process.env.DB_STORAGE || './data/database.sqlite',
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  logging: false
});
