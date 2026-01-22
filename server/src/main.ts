import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppConfigFactory } from './common/config/app.config';

async function bootstrap(): Promise<void> {
  const config = AppConfigFactory.create();
  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend
  app.enableCors({
    origin: config.frontendUrl,
    credentials: true,
  });

  await app.listen(config.port);
  console.log(`HTTP server listening on port ${config.port}`);
}

bootstrap().catch((error: unknown) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
