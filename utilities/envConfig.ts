import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env from root directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export type Environment = 'DEV' | 'UAT' | 'PROD';

export interface EnvConfiguration {
  environment: Environment;
  baseUrl: string;
  username: string;
  password: string;
  browser: string;
  headless: boolean;
  slowMo: number;
  defaultTimeout: number;
  retry: number;
}

export class EnvConfig {
  private static instance: EnvConfig;
  private readonly config: EnvConfiguration;

  private constructor() {
    const rawEnv = (process.env.ENV || 'DEV').toUpperCase();
    const environment: Environment = (['DEV', 'UAT', 'PROD'].includes(rawEnv) ? rawEnv : 'DEV') as Environment;

    const baseUrl = process.env[`BASE_URL_${environment}`] || 'https://automationexercise.com';
    const username = process.env[`USERNAME_${environment}`] || '';
    const password = process.env[`PASSWORD_${environment}`] || '';
    const browser = process.env.BROWSER || 'chromium';
    const headless = process.env.HEADLESS !== 'false';
    const slowMo = parseInt(process.env.SLOW_MO || '0', 10);
    const defaultTimeout = parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10);
    const retry = parseInt(process.env.RETRY || '2', 10);

    this.config = {
      environment,
      baseUrl,
      username,
      password,
      browser,
      headless,
      slowMo,
      defaultTimeout,
      retry
    };
  }

  public static getInstance(): EnvConfig {
    if (!EnvConfig.instance) {
      EnvConfig.instance = new EnvConfig();
    }
    return EnvConfig.instance;
  }

  public getConfig(): EnvConfiguration {
    return this.config;
  }
}

export const envConfig = EnvConfig.getInstance().getConfig();
