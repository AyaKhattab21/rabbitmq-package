import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Connection, Channel, connect } from 'amqplib';

@Injectable()
export class ConnectionService implements OnModuleDestroy {
  private connection: Connection;
  private channel: Channel;

  async connect(uri: string) {
    if (!this.connection) {
      this.connection = await connect(uri);
      this.channel = await this.connection.createChannel();
    }
    return this.channel;
  }

  async getChannel() {
    if (!this.channel) throw new Error('RabbitMQ not connected yet');
    return this.channel;
  }

  async onModuleDestroy() {
    await this.connection?.close();
  }
}
