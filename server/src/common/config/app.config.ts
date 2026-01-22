/**
 * Application configuration interface
 */
export interface AppConfig {
  readonly port: number;
  readonly wsPort: number;
  readonly frontendUrl: string;
  readonly openaiApiKey: string;
  readonly openaiModel: string;
}

import dotenv from 'dotenv'

dotenv.config();

/**
 * Configuration factory
 * Follows Factory pattern
 */
export class AppConfigFactory {
  public static create(): AppConfig {
    const port = this.getEnvNumber('PORT', 3000);
    const wsPort = this.getEnvNumber('WS_PORT', 3001);
    const frontendUrl = this.getEnvString('FRONTEND_URL', 'http://localhost:5173');
    const openaiApiKey = this.getEnvString('OPENAI_API_KEY');
    const openaiModel = this.getEnvString('OPENAI_MODEL', 'gpt-3.5-turbo');

    if (!openaiApiKey) {
      throw new Error('OPENAI_API_KEY environment variable is required');
    }

    return {
      port,
      wsPort,
      frontendUrl,
      openaiApiKey,
      openaiModel,
    };
  }

  private static getEnvString(key: string, defaultValue?: string): string {
    const value = process.env[key];
    if (!value && defaultValue === undefined) {
      throw new Error(`Environment variable ${key} is required`);
    }
    return value || defaultValue!;
  }

  private static getEnvNumber(key: string, defaultValue: number): number {
    const value = process.env[key];
    if (!value) {
      return defaultValue;
    }
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) {
      throw new Error(`Environment variable ${key} must be a valid number`);
    }
    return parsed;
  }
}
