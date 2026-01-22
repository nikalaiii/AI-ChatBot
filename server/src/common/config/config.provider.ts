import { Provider } from '@nestjs/common';
import { AppConfig, AppConfigFactory } from './app.config';

/**
 * Configuration provider factory
 * Follows Factory pattern
 */
export const APP_CONFIG_PROVIDER: Provider<AppConfig> = {
  provide: 'APP_CONFIG',
  useFactory: (): AppConfig => AppConfigFactory.create(),
};
