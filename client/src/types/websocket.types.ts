/**
 * WebSocket message types for client-server communication
 */
export type MessageType = 'message' | 'error' | 'done';

/**
 * WebSocket message structure
 */
export interface WebSocketMessage {
  readonly type: MessageType;
  readonly content: string;
}

/**
 * WebSocket hook return type
 */
export interface UseWebSocketReturn {
  readonly messages: string;
  readonly isConnected: boolean;
  readonly error: string | null;
  readonly sendMessage: (message: string) => void;
  readonly disconnect: () => void;
  readonly connect: () => void;
}
