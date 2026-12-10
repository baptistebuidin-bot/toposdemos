/**
 * Central configuration for all external URLs and assets.
 *
 * ── HOW TO COMPLETE THIS FILE ────────────────────────────────────────────────
 * Every value marked as a PLACEHOLDER below (PDF links, contact email, logos,
 * social links) must be replaced with the real value. As long as a value keeps
 * its placeholder form ("PLACEHOLDER_…"), the website displays a clearly
 * identifiable "link to be added" notice instead of a broken link.
 *
 * Nothing else in the codebase needs to be edited: all components read from
 * this file.
 */

export const PLACEHOLDER_PREFIX = 'PLACEHOLDER_';

export const isPlaceholder = (value: string | null | undefined): boolean =>
  !!value && value.startsWith(PLACEHOLDER_PREFIX);

/* ── Organising institutions ─────────────────────────────────────────────── */

export const panteion = {
  website: 'https://www.panteion.gr/',
  // PLACEHOLDER: official logo files to be added in /public/images/logos/
  logo: 'PLACEHOLDER_LOGO_PANTEION',
};

export const protagoras = {
  website: 'https://www.protagoras.be/',
  // PLACEHOLDER: official logo files to be added in /public/images/logos/
  logo: 'PLACEHOLDER_LOGO_PROTAGORAS',
};

/* ── Institutional / event partners (2026 programme acknowledgements) ────── */

export const partnerSites: Record<string, string | null> = {
  // Organisation internationale de la Francophonie
  oif: 'https://www.francophonie.org/',
  // Ambassade de France en Grèce
  frenchEmbassy: 'https://gr.ambafrance.org/',
  // Institut français de Grèce
  institutFrancais: 'https://www.institutfrancais.gr/',
  // Représentation de la Commission européenne en Grèce
  ecRepresentation: 'https://greece.representation.ec.europa.eu/',
  // Fondation Lilian Voudouri
  lilianVoudouri: null, // TODO: add official website when confirmed
  // Fondation culturelle Piraeus (PIOP)
  piraeusCultural: 'https://www.piop.gr/',
  // Fondation du patrimoine de Tinos (Ídryma Tinakoú Politismoú)
  culturalFoundationTinos: null, // TODO: add official website when confirmed
  // Municipalité de Tinos
  municipalityTinos: null, // TODO: add official website when confirmed
  // Association culturelle Platia (Tinos)
  platiaAssociation: null, // TODO: add official website when confirmed
  // ERT S.A. (media partner)
  ert: 'https://www.ert.gr/',
};

/* ── Downloadable academic resources (externally hosted PDFs) ────────────── */

export interface PdfResource {
  /** Replace the placeholder with the public URL of the hosted PDF. */
  url: string;
  /** Optional: set to a /images/… path once an official cover is provided. */
  cover: string | null;
}

export const pdfResources: Record<
  'seminarReportFr' | 'seminarReportEn' | 'conference2026Programme' | 'symposium2026Programme' | 'callForContributions',
  PdfResource
> = {
  seminarReportFr: {
    url: 'PLACEHOLDER_PDF_SEMINAR_REPORT_FR',
    cover: null,
  },
  seminarReportEn: {
    url: 'PLACEHOLDER_PDF_SEMINAR_REPORT_EN',
    cover: null,
  },
  conference2026Programme: {
    url: 'PLACEHOLDER_PDF_2026_CONFERENCE_PROGRAMME',
    cover: null,
  },
  symposium2026Programme: {
    url: 'PLACEHOLDER_PDF_SYMPOSIUM_PROGRAMME',
    cover: null,
  },
  callForContributions: {
    url: 'PLACEHOLDER_PDF_CALL_FOR_PAPERS',
    cover: null,
  },
};

/* ── Contact ─────────────────────────────────────────────────────────────── */

export const contact = {
  // PLACEHOLDER: official programme email address
  email: 'PLACEHOLDER_CONTACT_EMAIL',
  postal: null as string | null, // e.g. department address, when confirmed
};

/* ── Social media ────────────────────────────────────────────────────────── */

export const socialLinks: { platform: string; url: string }[] = [
  // PLACEHOLDER: uncomment and complete when official accounts exist
  // { platform: 'LinkedIn', url: 'https://www.linkedin.com/…' },
  // { platform: 'Facebook', url: 'https://www.facebook.com/…' },
  // { platform: 'Instagram', url: 'https://www.instagram.com/…' },
];

/* ── Submissions (call for contributions) ────────────────────────────────── */

export const callForContributions = {
  submissionEmail: 'baptiste.buidin@galilee.be',
  deadlineProposals: '2026-12-31',
  deadlineFullPapers: '2027-03-31',
  publication: '2027-09',
};

/* ── Images ──────────────────────────────────────────────────────────────── */

export const images = {
  heroEngraving: 'images/engraving-panorama.jpg',
  athensEngraving: 'images/engraving-athens.jpg',
  tinosEngraving: 'images/engraving-tinos.jpg',
  /**
   * PLACEHOLDER: homepage hero photo (landscape, 4:3 or 3:2). Drop the file in
   * /public/images/ (e.g. topos-demos-hero.jpg) and set the path here; until
   * then a discreet neutral background is displayed instead.
   */
  heroPhoto: null as string | null,
  /**
   * PLACEHOLDER: additional photographs (event photos, campus views, Tinos
   * landscapes) to be added in /public/images/ — the layout degrades
   * gracefully when they are absent.
   */
};
