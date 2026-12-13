import type { OnApplicationShutdown } from '@nestjs/common';
import type { DatabaseClient } from '@civicwatch/database';

export type DatabaseState = 'available' | 'not-configured' | 'unavailable';

export class DatabaseReadinessService implements OnApplicationShutdown {
  constructor(
    private readonly client: DatabaseClient | null,
    private readonly configured: boolean,
  ) {}

  async getState(): Promise<DatabaseState> {
    if (this.client === null) return this.configured ? 'unavailable' : 'not-configured';

    try {
      await this.client.pool.query('SELECT 1');
      return 'available';
    } catch {
      return 'unavailable';
    }
  }

  async onApplicationShutdown(): Promise<void> {
    await this.client?.pool.end();
  }
}
