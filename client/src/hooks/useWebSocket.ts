import { useEffect, useRef, useState, useCallback } from 'react';
import type { UseWebSocketReturn, WebSocketMessage } from '../types/websocket.types';

/**
 * Type guard for WebSocket message validation
 */
const isWebSocketMessage = (data: unknown): data is WebSocketMessage => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const message = data as Record<string, unknown>;
  return (
    typeof message.type === 'string' &&
    ['message', 'error', 'done'].includes(message.type) &&
    typeof message.content === 'string'
  );
};

/**
 * Custom React hook for WebSocket communication
 * Follows Single Responsibility Principle
 */
export const useWebSocket = (url: string): UseWebSocketReturn => {
  const [messages, setMessages] = useState<string>('');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const currentMessageRef = useRef<string>('');

  const connect = useCallback((): void => {
    try {
      const ws = new WebSocket(url);

      ws.onopen = (): void => {
        wsRef.current = ws;
        setIsConnected(true);
        setError(null);
      };

      ws.onmessage = (event: MessageEvent<string>): void => {
        try {
          const data: unknown = JSON.parse(event.data);
          if (!isWebSocketMessage(data)) {
            setError('Invalid message format received');
            return;
          }

          if (data.type === 'message') {
            currentMessageRef.current += data.content;
            setMessages(currentMessageRef.current);
          } else if (data.type === 'done') {
            currentMessageRef.current = '';
          } else if (data.type === 'error') {
            setError(data.content);
            currentMessageRef.current = '';
          }
        } catch (parseError: unknown) {
          console.error('Failed to parse message:', parseError);
          setError('Failed to parse server message');
        }
      };

      ws.onerror = (): void => {
        setError('Connection error occurred');
      };

      ws.onclose = (): void => {
        setIsConnected(false);
        wsRef.current = null;
      };
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to connect');
      setIsConnected(false);
    }
  }, [url]);

  const sendMessage = useCallback((message: string): void => {
    const ws = wsRef.current;

    if (!ws) {
      setError('Socket not initialized');
      return;
    }

    if (ws.readyState !== WebSocket.OPEN) {
      setError(`Socket not open (state: ${ws.readyState})`);
      return;
    }

    currentMessageRef.current = '';
    setMessages('');
    setError(null);
    ws.send(message);
  }, []);

  const disconnect = useCallback((): void => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    messages,
    isConnected,
    error,
    sendMessage,
    disconnect,
    connect,
  };
};
