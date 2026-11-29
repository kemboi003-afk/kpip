type EndpointState = 'available' | 'unavailable' | 'not-ready';

async function checkEndpoint(path: string): Promise<EndpointState> {
  const baseUrl = process.env.API_BASE_URL ?? 'http://127.0.0.1:4000/api/v1';

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(1200),
    });

    if (response.ok) return 'available';
    const payload: unknown = await response.json();
    if (
      typeof payload === 'object' &&
      payload !== null &&
      'status' in payload &&
      payload.status === 'not-ready'
    ) {
      return 'not-ready';
    }
    return 'unavailable';
  } catch {
    return 'unavailable';
  }
}

export async function ApiConnection() {
  const [api, readiness] = await Promise.all([
    checkEndpoint('/health'),
    checkEndpoint('/health/ready'),
  ]);
  const state = api === 'unavailable' ? 'unavailable' : readiness;
  const label =
    state === 'available'
      ? 'Services connected'
      : state === 'not-ready'
        ? 'Database not connected'
        : 'API offline';

  return (
    <span className={`service-status ${state}`} title="API health and database readiness">
      <i />
      {label}
    </span>
  );
}
