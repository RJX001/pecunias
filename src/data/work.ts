/**
 * Legacy carousel shape, kept so ResultsCarousel still typechecks.
 * These are the same four archive studies. No public result figures.
 */

export type CaseStudy = {
  tags: string;
  name: string;
  stat: string;
  description: string;
  /** True only when a displayed figure is illustrative. No figures are published. */
  isPlaceholder: boolean;
  /** When true, this study is eligible for the hero Results carousel. */
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    tags: "Website Design · Digital Content",
    name: "Atlantis Linen Services",
    stat: "",
    description:
      "A linen hire website for UK hotels, serviced apartments and restaurants. Visitors can explore the range and request a quote.",
    isPlaceholder: false,
    featured: false,
  },
  {
    tags: "Platform Development · AI Engineering",
    name: "CardChart",
    stat: "",
    description:
      "A trading card platform bringing market data, pricing insights and AI tools into one place.",
    isPlaceholder: false,
    featured: false,
  },
  {
    tags: "Marketplace Design · Platform Development",
    name: "Marketplays",
    stat: "",
    description:
      "An advertising marketplace where businesses can discover spaces and connect with the people who own them.",
    isPlaceholder: false,
    featured: false,
  },
  {
    tags: "E-commerce · Website Design",
    name: "Completely Secured",
    stat: "",
    description:
      "An e-commerce website that brings bollard products and installation services together.",
    isPlaceholder: false,
    featured: false,
  },
];
