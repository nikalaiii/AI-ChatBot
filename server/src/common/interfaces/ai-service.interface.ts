import { StreamChunk } from '../types/stream-chunk.type';

/**
 * Injection token for AI service
 * Used for dependency injection since interfaces don't exist at runtime
 */
export const AI_SERVICE_TOKEN = Symbol('AI_SERVICE');

/**
 * Interface for AI service abstraction
 * Follows Dependency Inversion Principle
 */
export interface IAIService {
  streamChatCompletion(message: string): AsyncGenerator<StreamChunk, void, unknown>;
}
