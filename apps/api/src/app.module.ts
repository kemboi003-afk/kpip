import { Controller, Get, Module, Res } from '@nestjs/common';
import type { Response } from 'express';
import { createDatabaseClient, type DatabaseClient } from '@civicwatch/database';
import { loadRuntimeConfig } from './config.js';
import { DatabaseReadinessService } from './database-readiness.service.js';
import { PreviewReportsController } from './preview-reports.controller.js';
import { PreviewReportsService } from './preview-reports.service.js';

const DATABASE_CLIENT = Symbol('DATABASE_CLIENT');

@Controller('health')
class HealthController {
  constructor(private readonly database: DatabaseReadinessService) {}

  @Get()
  getHealth(): { status: 'ok'; mode: 'development-foundation' } {
    return { status: 'ok', mode: 'development-foundation' };
  }

  @Get('ready')
  async getReadiness(@Res({ passthrough: true }) response: Response): Promise<{
    status: 'ready' | 'not-ready';
    checks: { database: 'available' | 'not-configured' | 'unavailable' };
  }> {
    const databaseState = await this.database.getState();
    response.status(databaseState === 'available' ? 200 : 503);
    return {
      status: databaseState === 'available' ? 'ready' : 'not-ready',
      checks: { database: databaseState },
    };
  }
}

@Module({
  controllers: [HealthController, PreviewReportsController],
  providers: [
    PreviewReportsService,
    {
      provide: DATABASE_CLIENT,
      useFactory: () => {
        const { databaseUrl } = loadRuntimeConfig();
        return databaseUrl === null ? null : createDatabaseClient(databaseUrl);
      },
    },
    {
      provide: DatabaseReadinessService,
      useFactory: (client: DatabaseClient | null) =>
        new DatabaseReadinessService(client, loadRuntimeConfig().databaseUrl !== null),
      inject: [DATABASE_CLIENT],
    },
  ],
})
export class AppModule {}
