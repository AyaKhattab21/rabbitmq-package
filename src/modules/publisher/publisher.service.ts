import { Injectable } from '@nestjs/common';
import { ConnectionService } from '../../connection.service';

@Injectable()
export class PublisherService {
  constructor(private readonly connection: ConnectionService) {}

  async publish(serviceName: string, log: any) {
    const channel = await this.connection.getChannel();
    await channel.assertExchange('logs', 'topic', { durable: true });
    const routingKey = `${serviceName}.logs`;
    channel.publish('logs', routingKey, Buffer.from(JSON.stringify(log)));
  }
}
