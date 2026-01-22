import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { IAIService } from '../common/interfaces/ai-service.interface';
import { StreamChunk } from '../common/types/stream-chunk.type';
import { OpenAIAPIError } from '../common/errors/openai-api.error';
import type { AppConfig } from '../common/config/app.config';

/**
 * OpenAI service implementation
 * Follows Single Responsibility Principle and implements IAIService interface
 */
@Injectable()
export class OpenAIService implements IAIService {
  private readonly client: OpenAI;
  private readonly model: string;

  constructor(@Inject('APP_CONFIG') config: AppConfig) {
    this.client = new OpenAI({ apiKey: config.openaiApiKey });
    this.model = config.openaiModel;
  }

  public async *streamChatCompletion(
    message: string,
  ): AsyncGenerator<StreamChunk, void, unknown> {
    try {
      const stream = await this.client.chat.completions.create({
        model: this.model,
        messages: [{ role: 'user', content: message }],
        stream: true,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          yield { content, done: false };
        }
      }

      yield { content: '', done: true };
    } catch (error: unknown) {
      if (error instanceof OpenAI.APIError) {
        throw new OpenAIAPIError(
          `OpenAI API error: ${error.message}`,
          error.code || 'API_ERROR',
          error.status,
        );
      }
      throw new OpenAIAPIError(
        `OpenAI API error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
