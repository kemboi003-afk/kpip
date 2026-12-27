'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  previewReportInputSchema,
  previewReportResponseSchema,
  syntheticReportExample,
} from '@civicwatch/contracts';
import type { PublicLocale } from '../public-locale';
import { getPublicCopy } from '../public-copy';

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://127.0.0.1:4000/api/v1';

export function ReportFormPreview({ locale }: { locale: PublicLocale }) {
  const t = getPublicCopy(locale).report;
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [previewReference, setPreviewReference] = useState<string | null>(null);

  async function handlePreviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (currentStep !== 3) {
      advanceStep(event.currentTarget);
      return;
    }

    const formData = new FormData(event.currentTarget);
    if (process.env.NODE_ENV !== 'development') {
      setSubmitted(true);
      setPreviewReference(null);
      setSubmissionError(null);
      return;
    }

    const parsedInput = previewReportInputSchema.safeParse({
      fictionalOnly: formData.get('fictionalOnly') === 'true',
      category: String(formData.get('category') ?? ''),
      approximateDate: String(formData.get('approximateDate') ?? ''),
      approximateTime: String(formData.get('approximateTime') ?? ''),
      broadArea: String(formData.get('broadArea') ?? ''),
      description: String(formData.get('description') ?? ''),
      sourceType: String(formData.get('sourceType') || 'Not provided'),
    });
    if (!parsedInput.success) {
      setSubmissionError(t.invalid);
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      const response = await fetch(`${apiBaseUrl}/dev/preview-reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsedInput.data),
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(t.unavailable);

      const parsedResponse = previewReportResponseSchema.safeParse(await response.json());
      if (!parsedResponse.success) {
        throw new Error(t.invalidResponse);
      }
      setPreviewReference(parsedResponse.data.report.reference);
      setSubmitted(true);
    } catch {
      setSubmissionError(t.failed);
    } finally {
      setIsSubmitting(false);
    }
  }

  function advanceStep(form: HTMLFormElement) {
    const stepPanel = form.querySelector<HTMLElement>(`[data-step="${currentStep}"]`);
    if (!stepPanel) return;

    const fields = stepPanel.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('input, select, textarea');
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
    }

    setCurrentStep((step) => Math.min(step + 1, 3));
  }

  function fillSyntheticExample(form: HTMLFormElement | null) {
    if (!form) return;
    const values = {
      category: syntheticReportExample.category,
      approximateDate: syntheticReportExample.approximateDate,
      approximateTime: syntheticReportExample.approximateTime,
      broadArea: syntheticReportExample.broadArea,
      description: syntheticReportExample.description,
      sourceType: syntheticReportExample.sourceType,
    };

    for (const [name, value] of Object.entries(values)) {
      const field = form.elements.namedItem(name);
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLSelectElement ||
        field instanceof HTMLTextAreaElement
      ) {
        field.value = value;
      }
    }
    setCurrentStep(1);
    setSubmitted(false);
    setPreviewReference(null);
    setSubmissionError(null);
  }

  return (
    <div className="report-preview-layout">
      <aside className="report-safety-panel" aria-label={t.beforeStart}>
        <span className="report-safety-symbol" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 4.5 27 25H5L16 4.5Z" />
            <path d="M16 12v6M16 21.5v.1" />
          </svg>
        </span>
        <span className="workspace-eyebrow">{t.safetyEyebrow}</span>
        <h2>{t.safetyHeading}</h2>
        <ul>
          {t.safetyBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <a className="report-emergency-link" href="/workspace/help">
          {t.urgentLink} <span aria-hidden="true">↗</span>
        </a>
      </aside>

      <section className="report-preview-card" aria-labelledby="report-form-heading">
        <div className="report-preview-warning" role="note">
          <strong>
            {process.env.NODE_ENV === 'development' ? t.devWarningTitle : t.prodWarningTitle}
          </strong>
          <p>{process.env.NODE_ENV === 'development' ? t.devWarning : t.prodWarning}</p>
        </div>

        <form
          autoComplete="off"
          onChange={() => {
            setSubmitted(false);
            setPreviewReference(null);
            setSubmissionError(null);
          }}
          onSubmit={handlePreviewSubmit}
        >
          <div className="report-form-heading">
            <div>
              <span className="workspace-eyebrow">{t.eyebrow}</span>
              <h2 id="report-form-heading">{t.heading}</h2>
            </div>
            <span className="report-required-note">
              <i aria-hidden="true">*</i> {t.required}
            </span>
          </div>

          <ol className="report-progress" aria-label={t.steps.join(', ')}>
            {t.steps.map((label, index) => (
              <li aria-current={currentStep === index + 1 ? 'step' : undefined} key={label}>
                <span>{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>

          {process.env.NODE_ENV === 'development' && (
            <button
              className="preview-sample-button"
              onClick={(event) => fillSyntheticExample(event.currentTarget.form)}
              type="button"
            >
              {t.fillExample}
            </button>
          )}

          <fieldset
            className="report-form-section report-step-panel"
            data-step="1"
            hidden={currentStep !== 1}
          >
            <legend>
              <span>01</span> {t.incidentDetails}
            </legend>
            <div className="report-field-grid">
              <label className="preview-field">
                {t.concernType}{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
                <select defaultValue="" name="category" required>
                  <option value="" disabled>
                    {t.chooseCategory}
                  </option>
                  {[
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
                  ].map((value, index) => (
                    <option key={value} value={value}>
                      {t.categories[index]}
                    </option>
                  ))}
                </select>
                <small>{t.categoryNote}</small>
              </label>

              <label className="preview-field">
                {t.date} <span className="optional-mark">{t.optional}</span>
                <input name="approximateDate" type="date" />
                <small>{t.dateNote}</small>
              </label>
              <label className="preview-field">
                {t.time} <span className="optional-mark">{t.optional}</span>
                <input name="approximateTime" type="time" />
                <small>{t.timeNote}</small>
              </label>
            </div>
          </fieldset>

          {currentStep === 1 && (
            <div className="report-step-actions">
              <button
                className="report-step-next"
                onClick={(event) => advanceStep(event.currentTarget.form!)}
                type="button"
              >
                {t.continue} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <fieldset
            className="report-form-section report-step-panel"
            data-step="2"
            hidden={currentStep !== 2}
          >
            <legend>
              <span>02</span> {t.generalLocation}
            </legend>
            <label className="preview-field">
              {t.broadArea}{' '}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
              <input
                maxLength={80}
                name="broadArea"
                placeholder={t.broadAreaPlaceholder}
                required
                type="text"
              />
              <small>{t.locationNote}</small>
            </label>
          </fieldset>

          {currentStep === 2 && (
            <div className="report-step-actions">
              <button className="report-step-back" onClick={() => setCurrentStep(1)} type="button">
                ← {t.back}
              </button>
              <button
                className="report-step-next"
                onClick={(event) => advanceStep(event.currentTarget.form!)}
                type="button"
              >
                {t.continue} <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <fieldset
            className="report-form-section report-observation-section report-step-panel"
            data-step="3"
            hidden={currentStep !== 3}
          >
            <legend>
              <span>03</span> {t.whatYouKnow}
            </legend>
            <label className="preview-field">
              {t.describe}{' '}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
              <textarea
                maxLength={800}
                name="description"
                placeholder={t.descriptionPlaceholder}
                required
                rows={5}
              />
              <small>{t.descriptionNote}</small>
            </label>

            <label className="preview-field">
              {t.sourceQuestion} <span className="optional-mark">{t.optional}</span>
              <select defaultValue="" name="sourceType">
                <option value="">{t.chooseOption}</option>
                {[
                  'I observed it directly',
                  'I heard about it from someone',
                  'A public source reported it',
                  'Not sure / prefer not to say',
                ].map((value, index) => (
                  <option key={value} value={value}>
                    {t.sources[index]}
                  </option>
                ))}
              </select>
              <small>{t.sourceNote}</small>
            </label>
          </fieldset>

          {currentStep === 3 && (
            <div className="report-step-panel" data-step="3">
              <label className="preview-consent report-preview-acknowledgement">
                <input name="fictionalOnly" required type="checkbox" value="true" />
                <span>{t.confirmation}</span>
              </label>

              <div className="report-step-actions">
                <button
                  className="report-step-back"
                  onClick={() => setCurrentStep(2)}
                  type="button"
                >
                  ← {t.back}
                </button>
                <button
                  className="preview-submit"
                  disabled={submitted || isSubmitting}
                  type="submit"
                >
                  {process.env.NODE_ENV === 'development' ? t.sendExample : t.finish}{' '}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          )}
          {submissionError && (
            <p className="preview-error" role="alert">
              {submissionError}
            </p>
          )}
          {submitted && (
            <p className="preview-submit-result" role="status">
              {previewReference ? (
                <>
                  {t.received} {previewReference} {t.receivedTail}{' '}
                  <Link href="/admin/reports">{t.openQueue}</Link>
                </>
              ) : (
                t.nothingSent
              )}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
