import dotenv from 'dotenv';

dotenv.config();

const required = [
  'DATABASE_URL',
  'REDIS_URL',
  'INGEST_API_KEY',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD'
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const config = {
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '0.0.0.0',
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL,
  databasePoolMax: Number(process.env.DATABASE_POOL_MAX || 10),
  redisUrl: process.env.REDIS_URL,
  deepseekApiKey: process.env.DEEPSEEK_API_KEY || '',
  deepseekBaseUrl: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com',
  deepseekModel: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
  ingestApiKey: process.env.INGEST_API_KEY,
  adminUsername: process.env.ADMIN_USERNAME,
  adminPassword: process.env.ADMIN_PASSWORD,
  jwtSecret: process.env.JWT_SECRET || 'your-jwt-secret-key',
  dalatCenterLat: Number(process.env.DALAT_CENTER_LAT || 11.9404),
  dalatCenterLng: Number(process.env.DALAT_CENTER_LNG || 108.4583)
};