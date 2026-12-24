/**
 * Shared domain and layout types for Vishal Barai's portfolio.
 * Data structures remain decoupled from UI components so each chapter
 * can evolve independently across upcoming modules.
 */

export type ChapterId =
  | "home"
  | "about"
  | "capabilities"
  | "projects"
  | "experience"
  | "education"
  | "beyond-code"
  | "resume"
  | "contact"
  | "footer";

export interface ChapterMeta {
  readonly id: ChapterId;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly status: "planned" | "in-progress" | "complete";
  readonly targetModule: string;
}

export interface NavigationItem {
  readonly id: ChapterId;
  readonly index: string;
  readonly label: string;
  readonly href: `#${ChapterId}`;
}

export interface SocialLinkItem {
  readonly id: "github" | "linkedin" | "instagram" | "email";
  readonly label: string;
  /** Set to a verified URL or mailto: address once configured. Null marks an unconfigured placeholder. */
  readonly href: string | null;
  readonly external: boolean;
  /** When true, omit completely from rendered UI until a real href is configured. */
  readonly hideWhenUnconfigured?: boolean;
  readonly placeholderNote: string;
}

export interface HeroStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  /** Marks placeholder values until verified personal metrics are supplied. */
  readonly isPlaceholder?: boolean;
}

export interface HeroBackgroundConfig {
  /** Public path or URL to the hero photograph (default: /images/hero-background.jpg). */
  readonly src: string;
  readonly alt: string;
  /** Responsive CSS object-position classes to preserve focal subject across breakpoints. */
  readonly objectPositionClassName: string;
}

export interface HeroContent {
  readonly srTitle: string;
  readonly background: HeroBackgroundConfig;
  readonly stats: readonly HeroStat[];
  readonly location: string;
  readonly philosophy: string;
}

export interface AboutVisualConfig {
  /** Optional public path to a personal portrait (default: /images/about-portrait.jpg). */
  readonly portraitSrc: string;
  readonly portraitAlt: string;
  readonly caption: string;
  readonly editionTag: string;
  readonly disciplineTags: readonly string[];
}

export interface AboutContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly headlineLine1: string;
  readonly headlineLine2Prefix: string;
  readonly headlineLine2Accent: string;
  readonly introLabel: string;
  readonly paragraphs: readonly string[];
  readonly visual: AboutVisualConfig;
  readonly philosophyPrefix: string;
  readonly philosophyAccent: string;
}

export interface CapabilityItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly focusArea: string;
  readonly detailNote: string;
  readonly technologies: readonly string[];
  /** Marks initial editable content suggestions for user review. */
  readonly isPlaceholder?: boolean;
}

export interface CapabilitiesContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly sectionSubtitle: string;
  readonly headlineLine1: string;
  readonly headlineLine2Prefix: string;
  readonly headlineLine2Accent: string;
  readonly headlineLine2Suffix: string;
  readonly introDescription: string;
  readonly categories: readonly CapabilityItem[];
  readonly marqueeItems: readonly string[];
  readonly closingLine1: string;
  readonly closingLine2: string;
  readonly closingLine3Prefix: string;
  readonly closingLine3Accent: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly shortDescription: string;
  readonly technologies: readonly string[];
  /** Path under public/ (e.g., /images/projects/adventurer.jpg) or verified remote URL. */
  readonly image: string;
  readonly imageAlt: string;
  readonly aspectClassName?: string;
  readonly githubUrl: string | null;
  readonly liveUrl: string | null;
  readonly featured: boolean;
  readonly year?: string;
  readonly problem?: string;
  readonly solution?: string;
  /** Marks editable placeholder details until final copy/URLs/screenshots are supplied. */
  readonly isPlaceholder?: boolean;
}

export interface ProjectWithAssetStatus extends ProjectItem {
  readonly hasImageAsset: boolean;
}

export interface ProjectsSectionContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly introDescription: string;
  readonly archiveCtaKicker: string;
  readonly archiveCtaSubcopy: string;
  readonly archiveCtaLabel: string;
  readonly archiveModalKicker: string;
  readonly archiveModalHeading: string;
  readonly archiveModalDescription: string;
}

export type CompetitionResult = "WINNER" | "RUNNER-UP" | "FINALIST" | "PARTICIPATED";

export interface InternshipItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly location?: string;
  readonly summary: string;
  readonly isPlaceholder?: boolean;
}

export interface LeadershipRoleTenure {
  readonly title: string;
  readonly period: string;
  readonly note?: string;
}

export interface LeadershipRoleItem {
  readonly id: string;
  readonly organization: string;
  readonly totalDuration: string;
  readonly location: string;
  readonly roles: readonly LeadershipRoleTenure[];
  readonly isCurrent?: boolean;
}

export interface FreelanceProjectItem {
  readonly id: string;
  readonly projectName: string;
  readonly serviceType: string;
  readonly shortDescription: string;
  readonly year: string;
  readonly projectUrl: string | null;
  readonly isPlaceholder?: boolean;
}

export interface CompetitionItem {
  readonly id: string;
  readonly name: string;
  readonly organizer?: string;
  readonly year?: string;
  readonly result: CompetitionResult;
  readonly resultLabel?: string;
  readonly description?: string;
  readonly certificateUrl: string | null;
  readonly eventUrl: string | null;
  readonly isPlaceholder?: boolean;
}

export type MilestonePlacement = "top" | "bottom" | "right";

export interface SignatureMilestone {
  readonly id: string;
  readonly index: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly meta?: string;
  /** Optional count badge when a milestone groups related entries (e.g., "04"). */
  readonly countBadge?: string;
  /** Normalized progress along total signature stroke length (0.0 -> 1.0). */
  readonly progress: number;
  readonly placement: MilestonePlacement;
  readonly isInitial?: boolean;
}

export interface ExperienceSectionContent {
  readonly chapterIndex: string;
  readonly chapterLabel: string;
  readonly manifestoLine: string;
  readonly archiveHeading: string;
  readonly archiveSubcopy: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly location?: string;
  readonly summary: string;
  readonly achievements: readonly string[];
}

export interface EducationRecord {
  readonly id: "undergraduate" | "higher-secondary" | "secondary";
  readonly index: "01" | "02" | "03";
  readonly levelLabel: string;
  readonly qualification: string;
  readonly discipline?: string;
  readonly institution?: string;
  readonly location?: string;
  readonly period?: string;
  readonly details?: string;
  /** Populate only with a verified institutional URL; omitted when absent. */
  readonly url?: string;
  readonly isPrimary?: boolean;
}

export interface AcademicAchievementItem {
  readonly id: string;
  readonly title: string;
  readonly issuer?: string;
  readonly year?: string;
  readonly description?: string;
  readonly url?: string;
}

export interface AcademicProjectItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly context?: string;
  readonly url?: string;
}

export interface AcademicCertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly completionDate?: string;
  readonly credentialUrl?: string;
}

export interface CourseworkGroup {
  readonly id: string;
  readonly domain: string;
  readonly subjects: readonly string[];
}

export interface AcademicArchiveData {
  readonly achievements: readonly AcademicAchievementItem[];
  readonly academicProjects: readonly AcademicProjectItem[];
  readonly certifications: readonly AcademicCertificationItem[];
  readonly coursework: readonly CourseworkGroup[];
}

export interface EducationSectionContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly rightLabel: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly introSentence: string;
  readonly archiveCtaLabel: string;
  readonly archiveCtaKicker: string;
  readonly archiveCtaSubcopy: string;
  readonly modalKicker: string;
  readonly modalHeading: string;
  readonly modalSubcopy: string;
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly details?: readonly string[];
}

export interface EditorialPhotoAsset {
  readonly id: string;
  /** Path under public/images/beyond-code/ — replace file or path to swap photography */
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly frameNumber: string;
  readonly isPlaceholder: boolean;
}

export interface EditorialNoteItem {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly isPlaceholder?: boolean;
}

export interface BeyondCodeCoverContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly volumeLabel: string;
  readonly issueMeta: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly supportingCopy: string;
  readonly coverPhoto: EditorialPhotoAsset;
  readonly insetPhoto: EditorialPhotoAsset;
}

export interface BeyondCodeSpreadBase {
  readonly id: string;
  readonly spreadNumber: string;
  readonly folioLabel: string;
  readonly headline: string;
  readonly subtitle: string;
  readonly entries: readonly EditorialNoteItem[];
}

export interface OutdoorsSpreadData extends BeyondCodeSpreadBase {
  readonly primaryPhoto: EditorialPhotoAsset;
  readonly secondaryPhoto: EditorialPhotoAsset;
}

export interface DisciplineSpreadData extends BeyondCodeSpreadBase {
  readonly primaryPhoto: EditorialPhotoAsset;
  readonly secondaryPhoto: EditorialPhotoAsset;
}

export interface ThinkingMindSpreadData extends BeyondCodeSpreadBase {
  readonly primaryPhoto: EditorialPhotoAsset;
  readonly cubePhoto: EditorialPhotoAsset;
  readonly rubiksFeature: {
    readonly dimensions: string;
    readonly metric: string;
    readonly caption: string;
    readonly isPlaceholder: boolean;
  };
}

export interface MakerSpreadData extends BeyondCodeSpreadBase {
  readonly primaryPhoto: EditorialPhotoAsset;
  readonly secondaryPhoto: EditorialPhotoAsset;
}

export interface CultureSpreadData extends BeyondCodeSpreadBase {
  readonly primaryPhoto: EditorialPhotoAsset;
}

export interface PerspectivePersonItem {
  readonly id: string;
  readonly index: string;
  readonly name: string;
  readonly monogram: string;
  readonly fieldLabel: string;
  /** Populate with an approved portrait path under public/images/beyond-code/ when ready */
  readonly portraitSrc: string | null;
  readonly portraitAlt: string;
  readonly description: string;
  readonly externalUrl: string | null;
  readonly isPlaceholder: boolean;
}

export interface MusicTrackItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly mood: string;
  readonly audioSrc: string;
}

export interface MusicCornerData {
  readonly heading: string;
  readonly supportingLine: string;
  readonly genreNote: string;
  readonly playlistTitle: string;
  readonly defaultTrackId: string;
  readonly tracks: readonly MusicTrackItem[];
  readonly artwork: EditorialPhotoAsset;
}

export interface BeyondCodeClosingData {
  readonly kicker: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly colophon: string;
  readonly collagePhotos: readonly EditorialPhotoAsset[];
}

export interface BeyondCodeData {
  readonly cover: BeyondCodeCoverContent;
  readonly outdoors: OutdoorsSpreadData;
  readonly discipline: DisciplineSpreadData;
  readonly thinkingMind: ThinkingMindSpreadData;
  readonly maker: MakerSpreadData;
  readonly culture: CultureSpreadData;
  readonly perspectiveHeading: string;
  readonly perspectiveSubcopy: string;
  readonly perspectivePeople: readonly PerspectivePersonItem[];
  readonly music: MusicCornerData;
  readonly closing: BeyondCodeClosingData;
}

export interface ResumeAssetConfig {
  /** Public path (e.g. "/resume/vishal-barai-resume.pdf") or verified HTTPS view URL */
  readonly filePath: string;
  /** Optional direct download URL (e.g. Google Drive export=download); defaults to filePath */
  readonly downloadUrl?: string;
  /** Filename suggested when the visitor downloads a same-origin PDF */
  readonly downloadFilename: string;
  /** Optional static preview image path (e.g. "/resume/resume-preview.png") */
  readonly previewImagePath?: string;
  readonly formatLabel: string;
  readonly documentTypeLabel: string;
  readonly pagesLabel: string;
}

export interface ResumeSectionContent {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly description: string;
  readonly supportingLine: string;
  readonly downloadLabel: string;
  readonly viewLabel: string;
  readonly sampleStamp: string;
  readonly unavailableNote: string;
  readonly asset: ResumeAssetConfig;
}

export interface ContactSocialItem {
  readonly id: "github" | "linkedin";
  readonly label: string;
  /** Set to your verified https:// profile URL when ready; null renders a non-broken placeholder state */
  readonly url: string | null;
  readonly placeholderHint: string;
}

export interface ContactData {
  readonly sectionIndex: string;
  readonly sectionLabel: string;
  readonly location?: string;
  readonly headline: {
    readonly line1: string;
    readonly line2: string;
    readonly line3: string;
  };
  readonly supportingCopy: string;
  readonly ctaLabel: string;
  /** Centralized placeholder email — replace with your real email to activate mailto: */
  readonly email: string;
  readonly isEmailPlaceholder: boolean;
  readonly socials: readonly [ContactSocialItem, ContactSocialItem];
  readonly footerSignature: string;
  readonly copyrightOwner: string;
  readonly copyrightYear: number;
  readonly backToTopLabel: string;
}

export interface QuoteInterludeData {
  readonly label?: string;
  readonly line1: string;
  readonly line2: string;
  readonly author: string;
}

export interface FooterSocialEntry {
  readonly id: "github" | "linkedin" | "email";
  readonly label: string;
  /** Populate with verified https:// URL (or email address for email); null displays non-clickable placeholderLabel */
  readonly href: string | null;
  readonly isExternal: boolean;
  readonly placeholderLabel: string;
}

export interface EditorialFooterData {
  readonly topLeftLabel: string;
  readonly location: string;
  readonly headlineLine1: string;
  readonly headlineLine2: string;
  readonly signatureName: string;
  readonly exploreLabel: string;
  readonly backToTopLabel: string;
  readonly socials: readonly [
    FooterSocialEntry,
    FooterSocialEntry,
    FooterSocialEntry,
  ];
  readonly copyrightYear: number;
  readonly ownerName: string;
  readonly closingSignature: string;
}

export interface DesignTokenSwatch {
  readonly name: string;
  readonly cssVar: string;
  readonly tailwindToken: string;
  readonly hex: string;
  readonly usage: string;
}
