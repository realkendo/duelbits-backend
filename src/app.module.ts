import { Module } from '@nestjs/common';
import { OddsModule } from './odds/odds.module';
import { AppController } from './app.controller';

@Module({
  imports: [OddsModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
