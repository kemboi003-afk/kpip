import { ReportFormPreview } from '../report-form-preview';

export default function ReportPreviewPage() {
  return (
    <>
      <section className="module-page-intro report-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">COMMUNITY REPORTING</span>
          <h1>Report an incident</h1>
          <p>
            Explore a draft of the reporting form. It is not an active channel and cannot send help
            or follow up.
          </p>
        </div>
      </section>
      <ReportFormPreview />
    </>
  );
}
