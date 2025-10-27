import { Module, DynamicModule, Global } from '@nestjs/common';
import { PublisherService } from './publisher.service';
import { ConnectionModule } from '../connection/connection.module';

@Global()
@Module({
  imports: [ConnectionModule.register()],
  providers: [PublisherService],
  exports: [PublisherService],
})
export class PublisherModule {}
