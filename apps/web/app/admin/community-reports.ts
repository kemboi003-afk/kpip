import { previewReportsResponseSchema, type PreviewReport } from '@civicwatch/contracts';

export async function getCommunityReports(): Promise<PreviewReport[] | null> {
  const apiBaseUrl =
    process.env.API_BASE_URL ??
    (process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:4000/api/v1' : null);
  if (!apiBaseUrl) return null;

  try {
    const response = await fetch(`${apiBaseUrl}/dev/preview-reports`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(1200),
    });
    if (!response.ok) return null;

    const parsed = previewReportsResponseSchema.safeParse(await response.json());
    return parsed.success ? parsed.data.reports : null;
  } catch {
    console.error('Community report data could not be loaded.');
    return null;
  }
}
