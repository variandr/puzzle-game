import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CliService } from './game/cli/cli.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false }); // Disable default logger to keep CLI clean
  const cliService = app.get(CliService);
  cliService.start();
}
bootstrap();
