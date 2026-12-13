import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import {
  syntheticReportExample,
  type PreviewReport,
  type PreviewReportInput,
} from '@civicwatch/contracts';
import { loadRuntimeConfig } from './config.js';

@Injectable()
export class PreviewReportsService {
  private readonly enabled = loadRuntimeConfig().nodeEnv === 'development';
  private readonly reports: PreviewReport[] = this.enabled ? [{ ...syntheticReportExample }] : [];
  private nextReference = 0;

  list(): PreviewReport[] {
    this.ensureDevelopmentPreview();
    return this.reports.map((report) => ({ ...report }));
  }

  create(input: PreviewReportInput): PreviewReport {
    this.ensureDevelopmentPreview();
    if (this.reports.length >= 51) {
      throw new HttpException(
        'Development preview queue limit reached',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    this.nextReference += 1;
    const report: PreviewReport = {
      ...input,
      reference: `PREVIEW-${String(this.nextReference).padStart(3, '0')}`,
      origin: 'Development API memory',
    };
    this.reports.push(report);
    return { ...report };
  }

  private ensureDevelopmentPreview(): void {
    if (!this.enabled) throw new NotFoundException();
  }
}
