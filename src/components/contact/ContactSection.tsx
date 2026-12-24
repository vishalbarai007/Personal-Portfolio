import { ArrowUpRight } from "lucide-react";
import { ContactBackToTop } from "@/components/contact/ContactBackToTop";
import { ContactStage } from "@/components/contact/ContactStage";
import { Container } from "@/components/ui/Container";
import { CONTACT_DATA } from "@/data/contactData";

function isValidExternalUrl(url: string | null): url is string {
  if (!url) {
    return false;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Chapter 08 / Final Chapter — Contact & Signature Footer (`#contact`).
 *
 * Bold, uncluttered publication back page driven by centralized configuration
 * in `src/data/contactData.ts`:
 * - 3-line oversized headline (`HAVE AN IDEA?` / `LET'S MAKE` / `IT HAPPEN.`)
 * - Single primary `mailto:` email CTA (`LET'S TALK ↗`) + readable email display
 * - Strictly GitHub and LinkedIn minimal links (never broken when unconfigured)
 * - Signature closing bar (`BUILT WITH CURIOSITY. DRIVEN BY POSSIBILITY.`) + Back to Top
 */
export function ContactSection() {
  const {
    sectionIndex,
    sectionLabel,
    location,
    headline,
    supportingCopy,
    ctaLabel,
    email,
    isEmailPlaceholder,
    socials,
    footerSignature,
    copyrightOwner,
    copyrightYear,
    backToTopLabel,
  } = CONTACT_DATA;

  return (
    <ContactStage>
      {/* Top Editorial Metadata Rule */}
      <Container className="w-full">
        <div className="flex items-center gap-4 sm:gap-6">
          <p
            data-contact-meta
            className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
          >
            <span className="text-accent-crimson">{sectionIndex}</span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span>{sectionLabel}</span>
          </p>

          <span
            aria-hidden="true"
            data-contact-meta-divider
            className="block h-px flex-1 bg-border-subtle"
          />

          {location ? (
            <p
              data-contact-meta
              className="shrink-0 font-mono text-[var(--text-label)] uppercase tracking-[0.2em] text-text-secondary"
            >
              {location}
            </p>
          ) : null}
        </div>
      </Container>

      {/* Main Closing Typographic Composition */}
      <Container className="my-auto w-full py-14 sm:py-16 lg:py-20">
        <h2
          id="contact-heading"
          className="font-display text-[clamp(3.15rem,9.6vw,8.75rem)] uppercase leading-[0.89] tracking-[0.02em]"
        >
          <span className="block overflow-hidden pb-[0.04em] text-text-primary">
            <span data-contact-line="1" className="block whitespace-nowrap">
              {headline.line1}
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.04em] text-accent-crimson sm:mt-1.5">
            <span data-contact-line="2" className="block whitespace-nowrap">
              {headline.line2}
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.04em] text-text-primary sm:mt-1.5">
            <span data-contact-line="3" className="block whitespace-nowrap">
              {headline.line3}
            </span>
          </span>
        </h2>

        {/* Supporting Copy + Primary Email CTA + Minimal Social Links */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border-subtle pt-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Supporting Copy & Readable Email */}
          <div className="lg:col-span-5">
            <p
              data-contact-copy
              className="max-w-md text-[length:var(--text-body-lg)] leading-[1.65] text-text-secondary"
            >
              {supportingCopy}
            </p>

            <div data-contact-socials className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              {socials.map((social) =>
                isValidExternalUrl(social.url) ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="group editorial-transition inline-flex min-h-[36px] items-center gap-1.5 border-b border-transparent pb-0.5 font-mono text-xs uppercase tracking-[0.2em] text-text-primary hover:border-accent-crimson hover:text-accent-crimson"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="editorial-motion h-3.5 w-3.5 text-accent-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <span
                    key={social.id}
                    aria-label={`${social.label} profile URL placeholder pending`}
                    className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-text-secondary/80"
                  >
                    <span>{social.label}</span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-text-secondary/55">
                      [PLACEHOLDER]
                    </span>
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Primary Email Action (`LET'S TALK ↗`) + Displayed Email */}
          <div
            data-contact-cta
            className="flex flex-col items-start lg:col-span-7 lg:items-end"
          >
            <a
              href={`mailto:${email}`}
              className="archive-cta-trigger group editorial-transition relative inline-flex min-h-[56px] items-baseline gap-4 border-b border-border-strong pb-3 text-text-primary hover:text-accent-crimson"
            >
              <span className="font-display text-[clamp(2.25rem,5.2vw,4.5rem)] uppercase leading-none tracking-[0.02em]">
                {ctaLabel}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="editorial-motion h-7 w-7 shrink-0 self-center text-accent-crimson group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-9 sm:w-9"
              />
              <span
                aria-hidden="true"
                className="archive-cta-underline absolute inset-x-0 -bottom-px h-[2px] bg-accent-crimson"
              />
            </a>

            <div className="mt-4 flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href={`mailto:${email}`}
                className="font-mono text-sm tracking-[0.06em] text-text-primary/90 transition-colors hover:text-accent-crimson sm:text-base"
              >
                {email}
              </a>
              {isEmailPlaceholder ? (
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary/65">
                  [PLACEHOLDER EMAIL]
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </Container>

      {/* Final Signature Footer Bar */}
      <Container className="w-full">
        <div
          data-contact-signature
          className="border-t border-border-subtle pt-6 sm:pt-7"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-text-primary">
                {footerSignature}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary/80">
                &copy; {copyrightYear} {copyrightOwner}
                {location ? ` · ${location}` : ""}
              </p>
            </div>

            <div className="md:shrink-0">
              <ContactBackToTop label={backToTopLabel} />
            </div>
          </div>
        </div>
      </Container>
    </ContactStage>
  );
}
