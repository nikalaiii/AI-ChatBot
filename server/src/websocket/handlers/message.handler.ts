import { Injectable, Inject } from '@nestjs/common';
import { WebSocket } from 'ws';
import type { IAIService } from '../../common/interfaces/ai-service.interface';
import { AI_SERVICE_TOKEN } from '../../common/interfaces/ai-service.interface';
import { ChatMessage } from '../../common/types/chat-message.type';
import { MessageValidator } from '../../common/validators/message.validator';
import { ValidationError } from '../../common/errors/validation.error';
import { OpenAIAPIError } from '../../common/errors/openai-api.error';

/**
 * Message handler for WebSocket connections
 * Follows Single Responsibility Principle
 */
@Injectable()
export class MessageHandler {
  constructor(@Inject(AI_SERVICE_TOKEN) private readonly aiService: IAIService) {}

  public async handleMessage(ws: WebSocket, data: Buffer): Promise<void> {
    try {
      const message = data.toString('utf-8');
      MessageValidator.validate(message);

      await this.streamResponse(ws, message);
    } catch (error: unknown) {
      this.handleError(ws, error);
    }
  }

  private async streamResponse(ws: WebSocket, message: string): Promise<void> {
    for await (const chunk of this.aiService.streamChatCompletion(message)) {
      if (chunk.done) {
        this.sendMessage(ws, { type: 'done', content: '' });
      } else {
        this.sendMessage(ws, {
          type: 'message',
          content: chunk.content,
        });
      }
    }
  }

  private handleError(ws: WebSocket, error: unknown): void {
    let errorMessage: string;

    if (error instanceof ValidationError) {
      errorMessage = error.message;
    } else if (error instanceof OpenAIAPIError) {
      errorMessage = error.message;
    } else if (error instanceof Error) {
      errorMessage = error.message;
    } else {
      errorMessage = 'An error occurred while processing your message';
    }

    console.error('Error processing message:', error);
    this.sendMessage(ws, {
      type: 'error',
      content: errorMessage,
    });
  }

  private sendMessage(ws: WebSocket, message: ChatMessage): void {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }
}
