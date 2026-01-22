/**
 * Custom error class for WebSocket errors
 */
export class WebSocketError extends Error {
  public readonly code: string;

  constructor(message: string, code: string = 'WEBSOCKET_ERROR') {
    super(message);
    this.name = 'WebSocketError';
    this.code = code;
    Object.setPrototypeOf(this, WebSocketError.prototype);
  }
}
