import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';

async function bootstrap() {
  const port = process.env.PORT || 4000;
  const persistence = process.env.PERSISTENCE || 'memory';
  const logger = new Logger('Bootstrap');
  try {
    const app = await NestFactory.create(AppModule, { cors: true });
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    logger.log(`Using favorites persistence: ${persistence}`);
    await app.listen(port);
    logger.log('Backend running on port ' + port);
  } catch (e: any) {
    logger.error('Startup failure', e?.stack || e);
    try {
      console.error('Startup error details:', {
        type: e && e.constructor && e.constructor.name,
        message: e && e.message,
        stack: e && e.stack,
        keys: e && Object.keys(e || {}),
        proto: e && Object.getPrototypeOf(e),
        toString: String(e),
      });
    } catch {}
    process.exit(1);
  }
}
bootstrap();
