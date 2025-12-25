import { Module } from '@nestjs/common';
import { GameService } from './game.service';
import { CliService } from './cli/cli.service';

@Module({
  providers: [GameService, CliService],
  exports: [CliService],
})
export class GameModule {}
