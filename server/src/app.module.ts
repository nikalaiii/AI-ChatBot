import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OpenAIService } from './openai/openai.service';
import { WebSocketGateway } from './websocket/websocket.gateway';
import { MessageHandler } from './websocket/handlers/message.handler';
import { APP_CONFIG_PROVIDER } from './common/config/config.provider';
import { AI_SERVICE_TOKEN } from './common/interfaces/ai-service.interface';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    AppService,
    APP_CONFIG_PROVIDER,
    OpenAIService,
    {
      provide: AI_SERVICE_TOKEN,
      useExisting: OpenAIService,
    },
    MessageHandler,
    WebSocketGateway,
  ],
})
export class AppModule {}
