import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Channel, connect, ChannelModel } from 'amqplib';

@Injectable()
export class ConnectionService implements OnModuleInit, OnModuleDestroy {
  private connection: ChannelModel | null = null;
  private channel: Channel | null = null;

  constructor(@Inject('RABBIT_URI') private readonly uri: string) {}

  async onModuleInit() {
    await this.connect(this.uri);
  }

  async connect(uri: string) {
    if (!this.connection) {
      this.connection = await connect(uri);
      this.channel = await this.connection.createChannel();

      await this.channel.assertExchange('logs', 'topic', { durable: true });
      await this.channel.assertQueue('ayanow.logs', { durable: true });
      await this.channel.bindQueue('ayanow.logs', 'logs', 'ayanow.logs');
      await this.channel.assertQueue('ayapay.logs', { durable: true });
      await this.channel.bindQueue('ayapay.logs', 'logs', 'ayapay.logs');
      await this.channel.assertQueue('aya.logs', { durable: true });
      await this.channel.bindQueue('aya.logs', 'logs', 'aya.logs');
    }
    return this.channel;
  }

  getChannel() {
    if (!this.channel) throw new Error('RabbitMQ not connected yet');
    return this.channel;
  }

  async onModuleDestroy() {
    await this.channel?.close();
    await this.connection?.close();
  }
}
