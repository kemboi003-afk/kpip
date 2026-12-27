import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { loadRuntimeConfig } from './config.js';

async function bootstrap(): Promise<void> {
  const envFile = resolve(process.cwd(), '../../.env');
  if (process.env.NODE_ENV !== 'production' && existsSync(envFile)) {
    process.loadEnvFile(envFile);
  }
  const config = loadRuntimeConfig();
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  if (config.nodeEnv === 'development') {
    app.enableCors({
      origin: 'http://127.0.0.1:3000',
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    });
  }
  const host = config.nodeEnv === 'production' ? '0.0.0.0' : '127.0.0.1';
  await app.listen(config.apiPort, host);
}

void bootstrap();
