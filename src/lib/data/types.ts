/**
 * Content model. Mirrors the planned WordPress Custom Post Types + ACF fields
 * (WEB-01-T10), so the local provider can be swapped for a WP REST provider
 * without touching components.
 */

export type ImageRef = {
  /** Path under /public or an absolute CMS URL */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** true while the image is a stand-in; renders a visible "Representative image" label */
  placeholder: boolean;
};

export type Business = {
  legalName: string;
  shortName: string;
  foundedYear: number;
  phone: string;
  phoneHref: string;
  email: string;
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  hours: { label: string; schema: string[] };
  paymentMethods: string[];
  segments: string[];
};

export type Credential = {
  id: string;
  name: string;
  detail: string;
  /** Only credentials with verifiedAt are shown publicly. */
  verifiedAt: string | null;
  source: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  body: string[];
  signs: string[];
  includes: string[];
  image: ImageRef;
};

export type ServiceArea = {
  slug: string;
  name: string;
  /** Confirmed by J-Conn? Until then, the city list comes from the original site. */
  zipCodes: string[];
};

export type ProjectCategory = "reroof" | "repair" | "storm" | "commercial";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  material: string;
  scope: string;
  /** true = sample content, must display the "Sample project" badge */
  sample: boolean;
  image: ImageRef;
  before?: ImageRef;
  after?: ImageRef;
};

export type Faq = { q: string; a: string; topic: string };

export type Problem = {
  id: string;
  label: string;
  serviceSlug: string;
  title: string;
  body: string;
};
