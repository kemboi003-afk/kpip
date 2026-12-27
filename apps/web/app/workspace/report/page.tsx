import { ReportFormPreview } from '../report-form-preview';
import { getPublicCopy } from '../../public-copy';
import { getPublicLocale } from '../../public-locale';

export default async function ReportPreviewPage() {
  const locale = await getPublicLocale();
  const t = getPublicCopy(locale).report;

  return (
    <>
      <section className="module-page-intro report-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">{t.eyebrow}</span>
          <h1>{t.pageTitle}</h1>
          <p>{t.pageIntro}</p>
        </div>
      </section>
      <ReportFormPreview locale={locale} />
    </>
  );
}
