import { Module, DynamicModule, Global } from '@nestjs/common';
import { ConnectionService } from '../../connection.service';
import { PublisherService } from './publisher.service';

@Global()
@Module({})
export class PublisherModule {
  static register(): DynamicModule {
    return {
      module: PublisherModule,
      providers: [
        ConnectionService,
        PublisherService,
        { provide: 'RABBIT_URI', useValue: ['amqp://localhost'] },
      ],
      exports: [PublisherService],
    };
  }
}
