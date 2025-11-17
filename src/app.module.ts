import { Module } from '@nestjs/common';
import { OddsModule } from './odds/odds.module';

@Module({
  imports: [OddsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
