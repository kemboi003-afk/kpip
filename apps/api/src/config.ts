export type RuntimeConfig = {
  nodeEnv: 'development' | 'test' | 'production';
  apiPort: number;
  databaseUrl: string | null;
};

export function loadRuntimeConfig(env: NodeJS.ProcessEnv = process.env): RuntimeConfig {
  const nodeEnv = env.NODE_ENV ?? 'development';
  if (nodeEnv !== 'development' && nodeEnv !== 'test' && nodeEnv !== 'production') {
    throw new Error('NODE_ENV must be development, test, or production');
  }

  const apiPort = Number(env.API_PORT ?? 4000);
  if (!Number.isInteger(apiPort) || apiPort < 1 || apiPort > 65535) {
    throw new Error('API_PORT must be an integer from 1 through 65535');
  }

  const databaseUrl = env.DATABASE_URL?.trim() || null;
  if (nodeEnv === 'production' && databaseUrl === null) {
    throw new Error('DATABASE_URL is required in production');
  }
  if (databaseUrl !== null) {
    try {
      const parsed = new URL(databaseUrl);
      if (!['postgres:', 'postgresql:'].includes(parsed.protocol) || !parsed.hostname) {
        throw new Error();
      }
      if (nodeEnv === 'development') {
        const host = parsed.hostname.replace(/^\[|\]$/g, '');
        if (!['localhost', '127.0.0.1', '::1'].includes(host)) throw new Error();
      }
    } catch {
      throw new Error('DATABASE_URL must be a valid PostgreSQL connection URL');
    }
  }

  return { nodeEnv, apiPort, databaseUrl };
}
