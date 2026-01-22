/**
 * Represents a chunk of streamed content from AI service
 */
export interface StreamChunk {
  readonly content: string;
  readonly done: boolean;
}
