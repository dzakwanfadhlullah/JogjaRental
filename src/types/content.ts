export type NavigationItem = { label: string; href: string };
export type SpecItem = { label: string; value: string };
export type Fleet = {
  id: string;
  name: string;
  slug: string;
  price: string;
  specs: SpecItem[];
  caption: string;
  image: string;
  imageAlt: string;
};
export type ExperienceItem = {
  id: string;
  label: string;
  image: string;
  alt: string;
};
export type TrustItem = {
  title: string;
  description: string;
};
export type FooterGroup = {
  title: string;
  links: NavigationItem[];
};
