import { Injectable, Inject, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Server as WebSocketServer, WebSocket } from 'ws';
import { MessageHandler } from './handlers/message.handler';
import type { AppConfig } from '../common/config/app.config';

/**
 * WebSocket Gateway
 * Follows Single Responsibility Principle - only manages WebSocket server lifecycle
 */
@Injectable()
export class WebSocketGateway implements OnModuleInit, OnModuleDestroy {
  private wss: WebSocketServer | null = null;

  constructor(
    @Inject('APP_CONFIG') private readonly config: AppConfig,
    private readonly messageHandler: MessageHandler,
  ) {}

  public onModuleInit(): void {
    this.wss = new WebSocketServer({ port: this.config.wsPort });
    this.setupConnectionHandlers();
    console.log(`WebSocket server listening on port ${this.config.wsPort}`);
  }

  public onModuleDestroy(): void {
    if (this.wss) {
      this.wss.close();
      console.log('WebSocket server closed');
    }
  }

  private setupConnectionHandlers(): void {
    if (!this.wss) {
      return;
    }

    this.wss.on('connection', (ws: WebSocket) => {
      console.log('Client connected');
      this.setupClientHandlers(ws);
    });
  }

  private setupClientHandlers(ws: WebSocket): void {
    ws.on('message', (data: Buffer) => {
      this.messageHandler.handleMessage(ws, data).catch((error: unknown) => {
        console.error('Unhandled error in message handler:', error);
      });
    });

    ws.on('close', () => {
      console.log('Client disconnected');
    });

    ws.on('error', (error: Error) => {
      console.error('WebSocket error:', error);
    });
  }
}
