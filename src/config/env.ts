import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface EnvConfig {
  baseUrl: string;
  headless: boolean;
  standardUser: string;
  lockedOutUser: string;
  password: string;
  defaultTimeout: number;
  actionTimeout: number;
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.trim().toLowerCase() === 'true';
}

function parseNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export const envConfig: EnvConfig = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  headless: parseBoolean(process.env.HEADLESS, true),
  standardUser: process.env.SAUCE_STANDARD_USER || 'standard_user',
  lockedOutUser: process.env.SAUCE_LOCKED_OUT_USER || 'locked_out_user',
  password: process.env.SAUCE_PASSWORD || 'secret_sauce',
  defaultTimeout: parseNumber(process.env.DEFAULT_TIMEOUT, 30_000),
  actionTimeout: parseNumber(process.env.ACTION_TIMEOUT, 10_000),
};

