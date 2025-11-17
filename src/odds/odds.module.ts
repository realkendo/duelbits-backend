import { Module } from '@nestjs/common';
import { OddsService } from './odds.service';
import { OddsGateway } from './odds.gateway';

@Module({
  providers: [OddsService, OddsGateway],
  exports: [OddsService],
})
export class OddsModule {}
