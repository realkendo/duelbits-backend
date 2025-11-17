import { Logger, OnModuleDestroy } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { OddsService } from './odds.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class OddsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect, OnModuleDestroy {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(OddsGateway.name);
  private intervalRef: NodeJS.Timeout | null = null;

  constructor(private oddsService: OddsService) {}

  afterInit() {
    this.logger.log('OddsGateway initialized');
    // start periodic update
    this.intervalRef = setInterval(() => {
      this.oddsService.updateOddsRandomly();
      const data = this.oddsService.getAll();
      // emit update
      if (this.server) {
        const connectedClients = this.server.sockets.sockets.size;
        this.logger.log(`Emitting odds update to ${connectedClients} connected client(s)`);
        this.server.emit('odds:update', data);
        this.logger.log(`Updated odds for ${data.length} matches`);
      } else {
        this.logger.warn('WebSocket server not initialized');
      }
    }, 10000); // every 10s
    
    // emit initial data
    setTimeout(() => {
      if (this.server) {
        const connectedClients = this.server.sockets.sockets.size;
        this.logger.log(`Emitting initial odds data to ${connectedClients} connected client(s)`);
        this.server.emit('odds:update', this.oddsService.getAll());
      }
    }, 500);
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    const connectedClients = this.server.sockets.sockets.size;
    this.logger.log(`Total connected clients: ${connectedClients}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    const connectedClients = this.server.sockets.sockets.size;
    this.logger.log(`Total connected clients: ${connectedClients}`);
  }

  onModuleDestroy() {
    if (this.intervalRef) {
      clearInterval(this.intervalRef);
      this.intervalRef = null;
      this.logger.log('OddsGateway interval cleared');
    }
  }
}
