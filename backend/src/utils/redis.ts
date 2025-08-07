import { createClient } from 'redis';
import logger from './logger';

const client = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => {
  logger.error('Redis Client Error:', err);
});

client.on('connect', () => {
  logger.info('✅ Redis connection established');
});

export const initializeRedis = async () => {
  try {
    await client.connect();
  } catch (error) {
    logger.error('❌ Redis connection failed:', error);
    throw error;
  }
};

export const redis = client;

// Cache utility functions
export const setCache = async (key: string, value: any, ttl: number = 3600) => {
  try {
    await client.setEx(key, ttl, JSON.stringify(value));
  } catch (error) {
    logger.error('Cache set error:', error);
  }
};

export const getCache = async (key: string) => {
  try {
    const value = await client.get(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    logger.error('Cache get error:', error);
    return null;
  }
};

export const deleteCache = async (key: string) => {
  try {
    await client.del(key);
  } catch (error) {
    logger.error('Cache delete error:', error);
  }
};
