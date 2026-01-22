/**
 * WebSocket message types
 */
export type MessageType = 'message' | 'error' | 'done';

/**
 * Chat message structure for WebSocket communication
 */
export interface ChatMessage {
  readonly type: MessageType;
  readonly content: string;
}
