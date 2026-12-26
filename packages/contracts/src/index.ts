import { z } from 'zod';

export const previewReportCategories = [
  'Armed conflict or battle',
  'Violence against civilians',
  'Protest or demonstration',
  'Riot or violent public disorder',
  'Election-related violence',
  'Communal or intercommunal conflict',
  'Political intimidation or violence',
  'Hate speech or incitement-related concern',
  'Explosion or remote violence',
  'Other peace or safety concern',
  'Not sure',
] as const;

export const previewSourceTypes = [
  'I observed it directly',
  'I heard about it from someone',
  'A public source reported it',
  'Not sure / prefer not to say',
  'Not provided',
] as const;

const approximateDateSchema = z
  .string()
  .max(10)
  .refine((value) => {
    if (value === '') return true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, 'Use a valid calendar date or leave the date blank');

const approximateTimeSchema = z
  .string()
  .regex(/^$|^([01]\d|2[0-3]):[0-5]\d$/, 'Use a local time or leave the time blank');

export const previewReportInputSchema = z
  .object({
    fictionalOnly: z.literal(true),
    category: z.enum(previewReportCategories),
    approximateDate: approximateDateSchema.default(''),
    approximateTime: approximateTimeSchema.default(''),
    broadArea: z.string().trim().min(2).max(80),
    description: z.string().trim().min(5).max(800),
    sourceType: z.enum(previewSourceTypes).default('Not provided'),
  })
  .strict();

export const previewReportSchema = previewReportInputSchema.extend({
  reference: z.string().min(1).max(40),
  receivedAt: z.string().datetime(),
});

export const previewReportsResponseSchema = z
  .object({
    mode: z.literal('development-preview'),
    reports: z.array(previewReportSchema),
  })
  .strict();

export const previewReportResponseSchema = z
  .object({
    mode: z.literal('development-preview'),
    report: previewReportSchema,
  })
  .strict();

export type PreviewReportInput = z.infer<typeof previewReportInputSchema>;
export type PreviewReport = z.infer<typeof previewReportSchema>;

export const syntheticReportExample: PreviewReport = {
  fictionalOnly: true,
  reference: 'DEMO-R-001',
  category: 'Protest or demonstration',
  approximateDate: '2026-01-15',
  approximateTime: '14:20',
  broadArea: 'Fictional area A',
  description:
    'Exercise only: a peaceful public demonstration in a fictional area ended early after heavy rain. No violence or injuries are part of this scenario.',
  sourceType: 'I observed it directly',
  receivedAt: '2026-01-15T11:05:00.000Z',
};

export const apiHealthSchema = z.object({
  status: z.literal('ok'),
  mode: z.literal('development-foundation'),
});

export type ApiHealth = z.infer<typeof apiHealthSchema>;
