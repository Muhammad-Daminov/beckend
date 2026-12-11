import 'dotenv/config';

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not configured in .env`);
  return value;
}

export const env = {
  PORT: Number(process.env.PORT ?? 3000),
  DATABASE_URL: requiredEnv('DATABASE_URL'),
  SUPERADMIN: {
    USERNAME: process.env.SUPERADMIN_USERNAME ?? 'superadmin',
    PASSWORD: process.env.SUPERADMIN_PASSWORD ?? 'superadmin123',
    FIRST_NAME: process.env.SUPERADMIN_FIRST_NAME ?? 'Super',
    LAST_NAME: process.env.SUPERADMIN_LAST_NAME ?? 'Admin',
    PHONE: process.env.SUPERADMIN_PHONE ?? null,
  },
  TOKEN: {
    ACCESS_KEY: requiredEnv('ACCESS_TOKEN_KEY'),
    ACCESS_TIME: process.env.ACCESS_TOKEN_TIME ?? '1d',
    REFRESH_KEY: requiredEnv('REFRESH_TOKEN_KEY'),
    REFRESH_TIME: process.env.REFRESH_TOKEN_TIME ?? '7d',
  },
};

export * from './database/prisma.module';
export * from './database/prisma.service';
