export type Lang = 'fr' | 'en' | 'el';

export type Route = 'home' | 'project' | 'activities' | 'partners' | 'resources';

export const ROUTES: Route[] = ['home', 'project', 'activities', 'partners', 'resources'];

export interface PageMeta {
  title: string;
  description: string;
}

export interface NavContent {
  home: string;
  project: string;
  activities: string;
  partners: string;
  resources: string;
  skipToContent: string;
  languageLabel: string;
  openMenu: string;
  closeMenu: string;
}

export interface AxisSummary {
  number: string;
  title: string;
  oneLiner: string;
}

export interface AxisBlock {
  number: string;
  title: string;
  body: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  linkTo: Route;
  linkLabel: string;
}

export interface EventLink {
  label: string;
  /** Key into pdfResources in config.ts */
  resource:
    | 'seminarReportFr'
    | 'seminarReportEn'
    | 'conference2026Programme'
    | 'symposium2026Programme'
    | 'callForContributions';
}

export interface SessionBlock {
  title: string;
  chair: string;
  participants: string;
}

export interface PartnerOrg {
  /** Key into partnerSites in config.ts */
  siteKey: string;
  name: string;
  note?: string;
}

export interface PersonEntry {
  name: string;
  affiliation: string;
}

export interface ResourceItem {
  label: string;
  description: string;
  resource:
    | 'seminarReportFr'
    | 'seminarReportEn'
    | 'conference2026Programme'
    | 'symposium2026Programme'
    | 'callForContributions';
}

export interface DeadlineStep {
  date: string;
  label: string;
}

export interface Dictionary {
  lang: Lang;
  /** Language of the previous editorial revision of the Greek version, if any */
  meta: {
    siteTitle: string;
    pages: Record<Route, PageMeta>;
    /** Set to true once the Greek content has been reviewed by a native academic reviewer */
    greekReviewPending?: boolean;
  };
  nav: NavContent;
  common: {
    pdfLinkPending: string;
    logoPending: string;
    download: string;
    consult: string;
    externalLinkLabel: string;
    backToTop: string;
    demoNotice: string;
    readAlso: string;
  };
  footer: {
    tagline: string;
    institutionsTitle: string;
    sectionsTitle: string;
    contactTitle: string;
    contactEmailPending: string;
    linksTitle: string;
    languageTitle: string;
    copyright: string;
    disclaimer: string;
  };
  home: {
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      intro: string[];
      caption: string;
      primaryCta: string;
      secondaryCta: string;
    };
    programme: {
      title: string;
      paragraphs: string[];
      linkLabel: string;
    };
    axes: {
      title: string;
      lead: string;
      items: AxisSummary[];
      linkLabel: string;
    };
    milestones: {
      title: string;
      lead: string;
      items: Milestone[];
    };
    news: {
      kicker: string;
      title: string;
      body: string[];
      cta: string;
    };
  };
  project: {
    title: string;
    lead: string;
    origins: {
      title: string;
      paragraphs: string[];
    };
    concepts: {
      title: string;
      topos: { term: string; definition: string };
      demos: { term: string; definition: string };
      relationship: string;
    };
    actors: {
      title: string;
      body: string;
    };
    approach: {
      title: string;
      interdisciplinarity: string;
      europe: string;
    };
    critical: {
      quote: string;
      body: string;
    };
    axes: {
      title: string;
      lead: string;
      items: AxisBlock[];
    };
  };
  activities: {
    title: string;
    lead: string;
    timelineTitle: string;
    timeline: { year: string; label: string }[];
    seminar2025: {
      id: string;
      date: string;
      venue: string;
      title: string;
      paragraphs: string[];
      axesTitle: string;
      axes: string[];
      figuresTitle: string;
      figures: string[];
      reportTitle: string;
      reportNote: string;
      links: EventLink[];
    };
    conference2026: {
      id: string;
      date: string;
      venue: string;
      title: string;
      paragraphs: string[];
      keynote: { label: string; name: string; bio: string; topic: string };
      panel: { label: string; intro: string; members: PersonEntry[] };
      chairs: { label: string; names: string };
      acknowledgments: { label: string; body: string };
      links: EventLink[];
    };
    symposium2026: {
      id: string;
      date: string;
      venue: string;
      title: string;
      paragraphs: string[];
      day1Title: string;
      day1Sessions: SessionBlock[];
      day2Title: string;
      day2Sessions: SessionBlock[];
      extras: string[];
      links: EventLink[];
    };
    athensCaption: string;
    tinosCaption: string;
  };
  partners: {
    title: string;
    lead: string;
    organisersTitle: string;
    organisers: {
      name: string;
      location: string;
      role: string;
      description: string;
      siteKey: string;
      logo: 'panteion' | 'protagoras';
    }[];
    hierarchyNote: string;
    institutionalPartnersTitle: string;
    institutionalPartners: PartnerOrg[];
    supportersTitle: string;
    supporters: PartnerOrg[];
    localPartnersTitle: string;
    localPartners: PartnerOrg[];
    mediaPartnersTitle: string;
    mediaPartners: PartnerOrg[];
    researchersTitle: string;
    researchersLead: string;
    coordinationTitle: string;
    coordination: PersonEntry[];
    contributors2025Title: string;
    contributors2025: PersonEntry[];
    speakers2026Title: string;
    speakers2026: PersonEntry[];
  };
  resources: {
    title: string;
    lead: string;
    cahier: {
      kicker: string;
      title: string;
      paragraphs: string[];
      axesTitle: string;
      axes: AxisSummary[];
      formatsTitle: string;
      formats: string[];
    };
    call: {
      title: string;
      body: string;
      deadlinesTitle: string;
      deadlines: DeadlineStep[];
      submissionTitle: string;
      submissionBody: string;
      cta: string;
    };
    libraryTitle: string;
    libraryLead: string;
    library: ResourceItem[];
  };
}
