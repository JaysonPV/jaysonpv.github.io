// `null` marks information still missing: the page shows a visible "à compléter" placeholder instead.

export interface Profile {
  readonly firstName: string;
  readonly lastName: string;
  readonly role: string;
  readonly degree: string;
  readonly summary: string;
  readonly email: string;
  readonly phone: string | null;
  readonly githubUrl: string;
  readonly linkedinUrl: string | null;
  readonly cvPath: string;
}

export interface Availability {
  readonly status: string;
  readonly duration: string;
  readonly rhythm: string;
  readonly rhythmNote: string;
  readonly mobility: readonly string[];
  readonly mobilityNote: string;
  readonly drivingLicence: string;
}

export interface KeyFact {
  readonly value: string;
  readonly label: string;
}

export type ReplayLineKind = 'text' | 'removed' | 'added' | 'note';

export interface ReplayLine {
  readonly kind: ReplayLineKind;
  readonly text: string;
}

export interface ReplayFrame {
  readonly fileName: string;
  readonly lines: readonly ReplayLine[];
}

export interface AiMethodStep {
  readonly title: string;
  readonly description: string;
  readonly frame: ReplayFrame;
}

export interface AiSection {
  readonly title: string;
  readonly lead: string;
  readonly steps: readonly AiMethodStep[];
  readonly caseStudy: {
    readonly label: string;
    readonly description: string;
    readonly points: readonly string[];
    readonly note: string;
  };
  readonly replayLabel: string;
  readonly siteNote: string;
}

export interface Experience {
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly role: string;
  readonly companyContext: string | null;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

export interface ArchitectureService {
  readonly technology: string;
  readonly role: string;
}

export interface Architecture {
  readonly frontend: ArchitectureService;
  readonly gateway: ArchitectureService;
  readonly services: readonly ArchitectureService[];
}

export interface InfrastructureNode {
  readonly name: string;
  readonly detail: string;
  // Short technical facts: address ranges, machine types, ports.
  readonly specs: readonly string[];
  readonly isMine: boolean;
}

export interface InfrastructureStep {
  // Label of the arrow that leads to the node; null when the arrow needs none.
  readonly via: string | null;
  readonly node: InfrastructureNode;
}

// One path through the infrastructure, read from top to bottom.
export interface InfrastructureLane {
  readonly title: string;
  readonly origin: string;
  readonly steps: readonly InfrastructureStep[];
}

// Building blocks shown side by side, without arrows between them.
export interface InfrastructureGroup {
  readonly title: string;
  readonly nodes: readonly InfrastructureNode[];
}

export interface Infrastructure {
  readonly title: string;
  readonly lanes: readonly InfrastructureLane[];
  readonly groups: readonly InfrastructureGroup[];
  readonly notes: readonly string[];
}

export type ProjectCode =
  | { readonly kind: 'github'; readonly url: string }
  | { readonly kind: 'private'; readonly note: string };

export interface ScreenshotImage {
  // File in src/assets/projects/.
  readonly fileName: string;
  readonly alt: string;
}

export interface ProjectScreenshot extends ScreenshotImage {
  readonly caption: string;
}

export interface JourneyStep {
  readonly label: string;
  readonly detail: string;
  // Shown in place of the project screenshot when the step is selected.
  readonly screenshot: ScreenshotImage | null;
}

export interface ProjectJourney {
  readonly title: string;
  readonly steps: readonly JourneyStep[];
  readonly outcomesLabel: string;
  readonly outcomes: readonly string[];
}

export interface Project {
  readonly title: string;
  readonly context: string;
  readonly period: string;
  readonly team: string | null;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly code: ProjectCode | null;
  readonly screenshot: ProjectScreenshot | null;
  readonly isFeatured: boolean;
  readonly architecture: Architecture | null;
  readonly infrastructure: Infrastructure | null;
  readonly journey: ProjectJourney | null;
}

export interface SkillGroup {
  readonly name: string;
  readonly items: readonly string[];
}

export interface Recommendation {
  readonly quote: string;
  // The letter is in French: other languages show the original quote plus a translation.
  readonly quoteTranslation: { readonly text: string; readonly note: string } | null;
  readonly author: string;
  readonly authorRole: string;
  readonly isPublicationApproved: boolean;
  readonly availabilityNote: string;
}

export interface Education {
  readonly degree: string;
  readonly school: string;
  readonly period: string;
  readonly highlights: readonly string[];
}

export interface Interest {
  readonly name: string;
  readonly detail: string | null;
}

export interface UiLabels {
  readonly skipToContent: string;
  readonly mainNavigation: string;
  readonly languageNavigation: string;
  readonly keyFactsLabel: string;
  readonly portraitAltPrefix: string;
  readonly architectureLabelPrefix: string;
  readonly missing: {
    readonly projectCode: string;
    readonly projectScreenshot: string;
    readonly linkedin: string;
    readonly recommendationApproval: string;
  };
  readonly downloadCv: string;
  readonly downloadCvShort: string;
  readonly contactMe: string;
  readonly sections: {
    readonly ai: string;
    readonly experiences: string;
    readonly projects: string;
    readonly skills: string;
    readonly recommendation: string;
    readonly education: string;
    readonly beyondCode: string;
    readonly contact: string;
  };
  readonly headings: {
    readonly experiences: string;
    readonly projects: string;
    readonly skills: string;
    readonly recommendation: string;
    readonly education: string;
    readonly beyondCode: string;
  };
  readonly availabilityLabels: {
    readonly duration: string;
    readonly rhythm: string;
    readonly mobility: string;
    readonly licence: string;
  };
  readonly myPart: string;
  readonly featuredProject: string;
  readonly viewCode: string;
  readonly skillsWithoutProjectNote: string;
  readonly skillUsagePrompt: string;
  readonly skillUsageTitle: string;
  readonly skillUsageKinds: {
    readonly experience: string;
    readonly project: string;
  };
  readonly softSkillsTitle: string;
  readonly languagesTitle: string;
  readonly interestsTitle: string;
  readonly contactTitle: string;
  readonly contactLead: string;
  readonly contactLabels: {
    readonly github: string;
    readonly linkedin: string;
    readonly linkedinValue: string;
    readonly phone: string;
    readonly cv: string;
  };
  readonly copyEmail: string;
  readonly emailCopied: string;
  readonly emailCopyFailed: string;
  readonly footerNote: string;
  readonly toComplete: string;
}

export type Lang = 'fr' | 'en';

export interface SiteContent {
  readonly lang: Lang;
  readonly ui: UiLabels;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly openGraphImagePath: string;
  };
  readonly profile: Profile;
  readonly availability: Availability;
  readonly keyFacts: readonly KeyFact[];
  readonly ai: AiSection;
  readonly experiences: readonly Experience[];
  readonly projects: readonly Project[];
  readonly skillGroups: readonly SkillGroup[];
  readonly skillsWithoutProject: readonly string[];
  readonly softSkills: readonly string[];
  readonly recommendation: Recommendation;
  readonly education: readonly Education[];
  readonly language: {
    readonly name: string;
    readonly level: string;
    readonly detail: string;
  };
  readonly interests: readonly Interest[];
}
