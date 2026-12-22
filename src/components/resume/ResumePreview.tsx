import Image from "next/image";
import type { ResumeAssetConfig } from "@/types";

interface ResumePreviewProps {
  asset: ResumeAssetConfig;
  sampleStamp: string;
  hasPdfFile: boolean;
  hasPreviewImage: boolean;
}

/**
 * First-page A4 Resume Document Preview.
 * - Renders the real static preview image or embedded PDF page 1 once uploaded.
 * - Until then, renders a clean, Swiss-structured paper sample sheet explicitly
 *   stamped `SAMPLE PREVIEW — REPLACE WITH ORIGINAL RESUME` without inventing
 *   personal history, grades, dates, or contact info.
 */
export function ResumePreview({
  asset,
  sampleStamp,
  hasPdfFile,
  hasPreviewImage,
}: ResumePreviewProps) {
  return (
    <div
      data-resume-preview
      className="mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[460px]"
    >
      <div className="border border-border-strong bg-bg-primary p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-4">
        {/* Top Document Frame Bar */}
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-border-subtle pb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-text-secondary">
          <span>
            {hasPdfFile ? asset.downloadFilename : "PAGE 01 // A4 PREVIEW"}
          </span>
          {/* <span className={hasPdfFile ? "text-text-primary" : "text-accent-crimson"}>
            {hasPdfFile ? "VERIFIED PDF" : "SAMPLE PREVIEW"}
          </span> */}
        </div>

        {/* A4 Sheet Surface (1 : 1.414 proportion) */}
        <div className="relative aspect-[1/1.414] w-full overflow-hidden border border-border-subtle bg-[#F4F2F0]">
          {hasPreviewImage && asset.previewImagePath ? (
            <Image
              src={asset.previewImagePath}
              alt="First page preview of Vishal Barai's resume"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover object-top"
            />
          ) : hasPdfFile ? (
            <iframe
              title="Resume first page PDF preview"
              src={`${asset.filePath}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              className="h-full w-full border-0 bg-[#F4F2F0]"
            />
          ) : (
            <div
              role="img"
              aria-label="Sample resume document layout placeholder awaiting original PDF"
              className="flex h-full flex-col justify-between p-5 text-[#050507] sm:p-7"
            >
              {/* Unmistakable Sample Preview Ribbon */}
              <div>
                <div className="border border-[#B91F32] bg-[#B91F32]/10 px-2.5 py-1.5 text-center font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#B91F32] sm:text-[9px]">
                  {sampleStamp}
                </div>

                {/* Paper Header Block */}
                <div className="mt-5 border-b border-[#050507]/20 pb-3.5">
                  <p className="font-display text-2xl uppercase leading-none tracking-[0.04em] text-[#050507] sm:text-[1.65rem]">
                    VISHAL BARAI
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#050507]/65">
                    FULL STACK DEVELOPER // GENERAL RESUME
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[8px] uppercase tracking-[0.12em] text-[#050507]/50">
                    <span>MUMBAI, INDIA</span>
                    <span>&middot;</span>
                    <span>vishalbaraiofficial02@gmail.com</span>
                    <span>&middot;</span>
                    <span>github.com/vishalbarai007</span>
                  </div>
                </div>

                {/* Structural Document Sections (No Invented Facts) */}
                <div className="mt-4 space-y-4">
                  {/* Experience */}
                  <div>
                    <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#B91F32]">
                      01 / EXPERIENCE
                    </p>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.03em] text-[#050507]">
                          FULL STACK ENGINEER — DOABLE WORKS
                        </span>
                        <span className="font-mono text-[8px] text-[#050507]/50">
                          2026
                        </span>
                      </div>
                      <div className="space-y-1.5 pt-0.5">
                        <span className="block h-1.5 w-[92%] bg-[#050507]/14" />
                        <span className="block h-1.5 w-[78%] bg-[#050507]/14" />
                      </div>
                    </div>
                  </div>

                  {/* Selected Projects */}
                  <div className="border-t border-[#050507]/12 pt-3">
                    <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#B91F32]">
                      02 / SELECTED PROJECTS
                    </p>
                    <div className="mt-2 space-y-2.5">
                      <div>
                        <span className="block h-2 w-[48%] bg-[#050507]/28" />
                        <span className="mt-1.5 block h-1.5 w-[88%] bg-[#050507]/14" />
                        <span className="mt-1 block h-1.5 w-[70%] bg-[#050507]/14" />
                      </div>
                      <div>
                        <span className="block h-2 w-[42%] bg-[#050507]/28" />
                        <span className="mt-1.5 block h-1.5 w-[84%] bg-[#050507]/14" />
                      </div>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="border-t border-[#050507]/12 pt-3">
                    <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#B91F32]">
                      03 / EDUCATION
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.03em] text-[#050507]">
                        B.TECH COMPUTER ENGINEERING — RGIT
                      </span>
                      <span className="font-mono text-[8px] text-[#050507]/50">
                        2023 – 2027 · MUMBAI
                      </span>
                    </div>
                  </div>

                  {/* Technical Capabilities */}
                  <div className="border-t border-[#050507]/12 pt-3">
                    <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#B91F32]">
                      04 / TECHNICAL STACK
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {["REACT", "NEXT.JS", "SPRING BOOT", "REST APIS", "DOCKER"].map(
                        (item) => (
                          <span
                            key={item}
                            className="border border-[#050507]/20 px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.12em] text-[#050507]/75"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Paper Footer */}
              <div className="flex items-center justify-between border-t border-[#050507]/15 pt-2.5 font-mono text-[7.5px] uppercase tracking-[0.16em] text-[#050507]/50">
                <span>DOCUMENT FORMAT: PDF</span>
                <span>01 / 01</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
