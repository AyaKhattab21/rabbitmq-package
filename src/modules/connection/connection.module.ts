// src/modules/connection/connection.module.ts
import { Module, DynamicModule, Global } from '@nestjs/common';
import { ConnectionService } from './connection.service';

@Global()
@Module({})
export class ConnectionModule {
  static register(uri: string = 'amqp://guest:guest@localhost:5672'): DynamicModule {
    return {
      module: ConnectionModule,
      providers: [
        {
          provide: 'RABBIT_URI',
          useValue: uri,
        },
        ConnectionService,
      ],
      exports: [ConnectionService],
    };
  }
}

