import { BadRequestException, Body, Controller, Get, Header, Post } from '@nestjs/common';
import { previewReportInputSchema } from '@civicwatch/contracts';
import { PreviewReportsService } from './preview-reports.service.js';

@Controller('dev/preview-reports')
export class PreviewReportsController {
  constructor(private readonly previewReports: PreviewReportsService) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  list() {
    return { mode: 'development-preview' as const, reports: this.previewReports.list() };
  }

  @Post()
  @Header('Cache-Control', 'no-store')
  create(@Body() body: unknown) {
    const parsed = previewReportInputSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({
        code: 'INVALID_PREVIEW_REPORT',
        message: 'Check the fictional example fields and try again.',
      });
    }

    return {
      mode: 'development-preview' as const,
      report: this.previewReports.create(parsed.data),
    };
  }
}
