import { Module } from '@nestjs/common';
import { RevokedController } from './revoked.controller';
import { RevokedTokenService } from './revoked.service';

@Module({
  imports: [],
  controllers: [RevokedController],
  providers: [
    RevokedTokenService,
  ],
  exports: [],
})
export class RevokedModule {}
