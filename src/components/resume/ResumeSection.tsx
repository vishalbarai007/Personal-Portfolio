import { existsSync } from "node:fs";
import path from "node:path";
import { Download, ExternalLink } from "lucide-react";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { ResumeStage } from "@/components/resume/ResumeStage";
import { Container } from "@/components/ui/Container";
import { RESUME_CONTENT } from "@/data/resume.data";

function resolvePublicAssetExists(src?: string): boolean {
  if (!src) {
    return false;
  }
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return true;
  }
  const relative = src.replace(/^\/+/, "");
  return existsSync(path.join(process.cwd(), "public", relative));
}

/**
 * Chapter 07 — Resume Section (`#resume`): "THE DETAILS. ON PAPER."
 *
 * Compact, functional editorial pause right after the Beyond Code magazine.
 * Automatically inspects `public/resume/` at render time so download & view
 * links activate seamlessly the moment a verified PDF is supplied, with zero
 * broken links in placeholder mode.
 */
export function ResumeSection() {
  const { asset } = RESUME_CONTENT;
  const hasPdfFile = resolvePublicAssetExists(asset.filePath);
  const hasPreviewImage = resolvePublicAssetExists(asset.previewImagePath);
  const downloadHref = asset.downloadUrl ?? asset.filePath;
  const isExternalDownload =
    downloadHref.startsWith("http://") || downloadHref.startsWith("https://");

  return (
    <ResumeStage>
      <Container className="w-full">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
          {/* Left Column — Editorial Heading, Actions & Document Metadata */}
          <div className="lg:col-span-6">
            <p
              data-resume-label
              className="inline-flex items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
            >
              <span className="text-accent-crimson">
                {RESUME_CONTENT.sectionIndex}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span>{RESUME_CONTENT.sectionLabel}</span>
            </p>

            <h2
              id="resume-heading"
              className="mt-5 font-display text-[clamp(3rem,7.2vw,6.5rem)] uppercase leading-[0.91] tracking-[0.02em]"
            >
              <span className="block overflow-hidden pb-[0.04em] text-text-primary">
                <span data-resume-headline-line className="block">
                  {RESUME_CONTENT.headlineLine1}
                </span>
              </span>
              <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
                <span data-resume-headline-line className="block">
                  {RESUME_CONTENT.headlineLine2}
                </span>
              </span>
            </h2>

            <p
              data-resume-info-item
              className="mt-6 max-w-lg text-[length:var(--text-body-lg)] leading-[1.65] text-text-primary/90"
            >
              {RESUME_CONTENT.description}
            </p>

            <p
              data-resume-info-item
              className="mt-2.5 max-w-lg text-sm leading-relaxed text-text-secondary"
            >
              {RESUME_CONTENT.supportingLine}
            </p>

            {/* Primary & Secondary Action Controls */}
            <div
              data-resume-info-item
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              {hasPdfFile ? (
                <>
                  <a
                    href={downloadHref}
                    download={isExternalDownload ? undefined : asset.downloadFilename}
                    target={isExternalDownload ? "_blank" : undefined}
                    rel={isExternalDownload ? "noopener noreferrer" : undefined}
                    className="group inline-flex min-h-[48px] items-center justify-center gap-3 border border-accent-crimson bg-accent-crimson px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-primary transition-colors hover:border-accent-crimson-hover hover:bg-accent-crimson-hover"
                  >
                    <Download
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                    <span>{RESUME_CONTENT.downloadLabel}</span>
                  </a>

                  <a
                    href={asset.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] items-center justify-center gap-3 border border-border-strong bg-transparent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-primary transition-colors hover:border-accent-crimson hover:text-accent-crimson"
                  >
                    <span>{RESUME_CONTENT.viewLabel}</span>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    aria-disabled="true"
                    aria-describedby="resume-pdf-pending-note"
                    className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-3 border border-accent-crimson/60 bg-accent-crimson/75 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-primary/85"
                  >
                    <Download aria-hidden="true" className="h-4 w-4" />
                    <span>{RESUME_CONTENT.downloadLabel}</span>
                  </button>

                  <button
                    type="button"
                    aria-disabled="true"
                    aria-describedby="resume-pdf-pending-note"
                    className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-3 border border-border-subtle bg-transparent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-text-secondary"
                  >
                    <span>{RESUME_CONTENT.viewLabel}</span>
                    <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {!hasPdfFile ? (
              <p
                id="resume-pdf-pending-note"
                data-resume-info-item
                className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary/80"
              >
                {RESUME_CONTENT.unavailableNote}
              </p>
            ) : null}

            {/* Compact Document Metadata Strip */}
            <dl
              data-resume-info-item
              className="mt-10 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6"
            >
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                  FORMAT
                </dt>
                <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-text-primary">
                  {asset.formatLabel}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                  DOCUMENT
                </dt>
                <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-text-primary">
                  {asset.documentTypeLabel}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary">
                  PAGES
                </dt>
                <dd className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-text-primary">
                  {asset.pagesLabel}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column — First-Page Resume Preview */}
          <div className="lg:col-span-6">
            <ResumePreview
              asset={asset}
              sampleStamp={RESUME_CONTENT.sampleStamp}
              hasPdfFile={hasPdfFile}
              hasPreviewImage={hasPreviewImage}
            />
          </div>
        </div>
      </Container>
    </ResumeStage>
  );
}
