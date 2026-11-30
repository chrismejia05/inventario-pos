import { PrismaClient } from '@prisma/client';
import { PrismaMssql } from '@prisma/adapter-mssql';

// Configuración del pool de conexiones para SQL Server
const sqlConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  server: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true, 
  },
};

// Instancia el adaptador pasando sqlConfig:
const adapter = new PrismaMssql(sqlConfig);

// Crea la instancia única de PrismaClient pasando { adapter }:
const prisma = new PrismaClient({ adapter });

export default prisma;