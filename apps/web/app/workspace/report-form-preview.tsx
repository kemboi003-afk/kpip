'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  previewReportInputSchema,
  previewReportResponseSchema,
  syntheticReportExample,
} from '@civicwatch/contracts';
import { SyntheticMapPreview } from './synthetic-map-preview';

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://127.0.0.1:4000/api/v1';

export function ReportFormPreview() {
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
      broadArea: String(formData.get('broadArea') ?? ''),
      description: String(formData.get('description') ?? ''),
      sourceType: String(formData.get('sourceType') || 'Not provided'),
    });
    if (!parsedInput.success) {
      setSubmissionError('Check the example fields and try again.');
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
      if (!response.ok) throw new Error('The local preview API is unavailable.');

      const parsedResponse = previewReportResponseSchema.safeParse(await response.json());
      if (!parsedResponse.success) {
        throw new Error('The local preview API returned an invalid response.');
      }
      setPreviewReference(parsedResponse.data.report.reference);
      setSubmitted(true);
    } catch {
      setSubmissionError('Could not reach the local preview API. Start the API and try again.');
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
      <aside className="report-safety-panel" aria-label="Before you start">
        <span className="report-safety-symbol" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 4.5 27 25H5L16 4.5Z" />
            <path d="M16 12v6M16 21.5v.1" />
          </svg>
        </span>
        <span className="workspace-eyebrow">YOUR SAFETY COMES FIRST</span>
        <h2>Share only what is safe to share.</h2>
        <ul>
          <li>Do not go closer to an incident or put anyone at risk to gather details.</li>
          <li>Leave out names, phone numbers, exact addresses and identifying details.</li>
          <li>No photo or evidence is needed for this preview.</li>
        </ul>
        <p className="report-safety-footnote">
          {process.env.NODE_ENV === 'development'
            ? 'This prototype sends fictional examples only to the local development API.'
            : 'This public preview is client-only. It does not send or save a report.'}
        </p>
        {process.env.NODE_ENV === 'development' && (
          <div className="report-example-note">
            <span className="synthetic-record-badge">SHARED FICTIONAL EXAMPLE</span>
            <strong>{syntheticReportExample.reference}</strong>
            <p>
              {syntheticReportExample.category} · {syntheticReportExample.broadArea} ·{' '}
              {syntheticReportExample.approximateDate}
            </p>
            <small>This same example appears in the admin report queue.</small>
          </div>
        )}
        <a className="report-emergency-link" href="/workspace/help">
          Need urgent help? View official contacts <span aria-hidden="true">↗</span>
        </a>
      </aside>

      <section className="report-preview-card" aria-labelledby="report-form-heading">
        <div className="report-preview-warning" role="note">
          <strong>
            {process.env.NODE_ENV === 'development'
              ? 'Development preview — fictional details only'
              : 'Demo preview — fictional details only'}
          </strong>
          <p>
            {process.env.NODE_ENV === 'development'
              ? 'Nothing is sent outside this computer or saved to disk. Preview entries appear in the admin queue until the local API restarts.'
              : 'This is a client-only demonstration. No entry is sent or saved.'}
          </p>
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
              <span className="workspace-eyebrow">INCIDENT REPORT / PREVIEW</span>
              <h2 id="report-form-heading">What happened?</h2>
            </div>
            <span className="report-required-note">
              <i aria-hidden="true">*</i> Required
            </span>
          </div>

          <ol className="report-progress" aria-label="Report preview steps">
            {['Details', 'Location', 'What happened'].map((label, index) => (
              <li aria-current={currentStep === index + 1 ? 'step' : undefined} key={label}>
                <span>{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>

          <button
            className="preview-sample-button"
            onClick={(event) => fillSyntheticExample(event.currentTarget.form)}
            type="button"
          >
            Fill with the synthetic example
          </button>

          <fieldset
            className="report-form-section report-step-panel"
            data-step="1"
            hidden={currentStep !== 1}
          >
            <legend>
              <span>01</span> Incident details
            </legend>
            <div className="report-field-grid">
              <label className="preview-field">
                Type of concern{' '}
                <span className="required-mark" aria-hidden="true">
                  *
                </span>
                <select defaultValue="" name="category" required>
                  <option value="" disabled>
                    Choose the closest category
                  </option>
                  <option>Armed conflict or battle</option>
                  <option>Violence against civilians</option>
                  <option>Protest or demonstration</option>
                  <option>Riot or violent public disorder</option>
                  <option>Election-related violence</option>
                  <option>Communal or intercommunal conflict</option>
                  <option>Political intimidation or violence</option>
                  <option>Hate speech or incitement-related concern</option>
                  <option>Explosion or remote violence</option>
                  <option>Other peace or safety concern</option>
                  <option>Not sure</option>
                </select>
                <small>A category is a starting point for review, not a verified finding.</small>
              </label>

              <label className="preview-field">
                Approximate date <span className="optional-mark">Optional</span>
                <input name="approximateDate" type="date" />
                <small>An estimate is fine. Leave blank if you are unsure.</small>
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
                Continue <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <fieldset
            className="report-form-section report-step-panel"
            data-step="2"
            hidden={currentStep !== 2}
          >
            <legend>
              <span>02</span> General location
            </legend>
            <label className="preview-field">
              Broad area{' '}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
              <input
                maxLength={80}
                name="broadArea"
                placeholder="Example: a sub-county or broad neighbourhood"
                required
                type="text"
              />
              <small>
                GPS is not requested. Do not include a street address, precise landmark, or a
                person’s location.
              </small>
            </label>
            <SyntheticMapPreview />
          </fieldset>

          {currentStep === 2 && (
            <div className="report-step-actions">
              <button className="report-step-back" onClick={() => setCurrentStep(1)} type="button">
                ← Back
              </button>
              <button
                className="report-step-next"
                onClick={(event) => advanceStep(event.currentTarget.form!)}
                type="button"
              >
                Continue <span aria-hidden="true">→</span>
              </button>
            </div>
          )}

          <fieldset
            className="report-form-section report-observation-section report-step-panel"
            data-step="3"
            hidden={currentStep !== 3}
          >
            <legend>
              <span>03</span> What you know
            </legend>
            <label className="preview-field">
              Describe what happened{' '}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
              <textarea
                maxLength={800}
                name="description"
                placeholder="Use a fictional example. Describe observable actions; leave out names and claims you cannot verify."
                required
                rows={5}
              />
              <small>
                Keep it brief. Do not identify people or communities, or include sensitive personal
                details.
              </small>
            </label>

            <label className="preview-field">
              How did you learn about this? <span className="optional-mark">Optional</span>
              <select defaultValue="" name="sourceType">
                <option value="">Choose an option</option>
                <option>I observed it directly</option>
                <option>I heard about it from someone</option>
                <option>A public source reported it</option>
                <option>Not sure / prefer not to say</option>
              </select>
              <small>Do not include the name or contact details of a source.</small>
            </label>
          </fieldset>

          {currentStep === 3 && (
            <div className="report-step-panel" data-step="3">
              <label className="preview-consent report-preview-acknowledgement">
                <input name="fictionalOnly" required type="checkbox" value="true" />
                <span>
                  I am using fictional details and understand this preview is a demonstration only.
                </span>
              </label>

              <div className="report-step-actions">
                <button
                  className="report-step-back"
                  onClick={() => setCurrentStep(2)}
                  type="button"
                >
                  ← Back
                </button>
                <button
                  className="preview-submit"
                  disabled={submitted || isSubmitting}
                  type="submit"
                >
                  Preview this fictional entry <span aria-hidden="true">→</span>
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
                  Preview {previewReference} is visible in the admin queue while the local API is
                  running. It exists in API process memory only; nothing is saved to disk.{' '}
                  <Link href="/admin/reports">Open the admin preview</Link>
                </>
              ) : (
                'Preview complete. No entry was created.'
              )}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
