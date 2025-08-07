import knex from 'knex';
import logger from '../utils/logger';

const config = {
  client: 'postgresql',
  connection: process.env.DATABASE_URL || {
    host: 'localhost',
    port: 5432,
    user: 'constellation',
    password: 'constellation',
    database: 'constellation_dev'
  },
  pool: {
    min: 2,
    max: 10
  },
  migrations: {
    directory: './migrations',
    tableName: 'knex_migrations'
  },
  seeds: {
    directory: './seeds'
  }
};

const db = knex(config);

export const initializeDatabase = async () => {
  try {
    await db.raw('SELECT 1');
    logger.info('✅ Database connection established');
    
    // Run migrations
    await db.migrate.latest();
    logger.info('✅ Database migrations completed');
  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    throw error;
  }
};

export default db;
