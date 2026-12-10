/**
 * Approved archive studies for the #work hero.
 * Descriptions are factual notes only. Do not add results, awards or metrics.
 * Screenshot files are 1265×712 (VP8 keyframes).
 */

export const PROJECT_SHOT = { width: 1265, height: 712 } as const;

export type PortfolioStudy = {
  number: string;
  shortName: string;
  name: string;
  url: string;
  disciplines: readonly [string, string];
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
};

export const caseStudies: readonly PortfolioStudy[] = [
  {
    number: "01",
    shortName: "Atlantis",
    name: "Atlantis Linen Services",
    url: "https://atlantislinenservices.co.uk/",
    disciplines: ["Website Design", "Digital Content"],
    description:
      "Website design and content for a linen hire service used by UK hotels, serviced apartments and restaurants.",
    image: {
      src: "/images/projects/atlantis.webp",
      alt: "homepage preview of Atlantis Linen Services",
      width: PROJECT_SHOT.width,
      height: PROJECT_SHOT.height,
    },
  },
  {
    number: "02",
    shortName: "CardChart",
    name: "CardChart",
    url: "https://www.cardchart.co.uk/",
    disciplines: ["Platform Development", "AI Engineering"],
    description:
      "Platform development and AI engineering for a trading card market, bringing pricing insights and tools into one place.",
    image: {
      src: "/images/projects/cardchart.webp",
      alt: "homepage preview of CardChart",
      width: PROJECT_SHOT.width,
      height: PROJECT_SHOT.height,
    },
  },
  {
    number: "03",
    shortName: "Marketplays",
    name: "Marketplays",
    url: "https://marketplays.co.uk/",
    disciplines: ["Marketplace Design", "Platform Development"],
    description:
      "Marketplace design and platform development, so businesses can discover advertising spaces and connect with the people who own them.",
    image: null,
  },
  {
    number: "04",
    shortName: "Completely Secured",
    name: "Completely Secured",
    url: "https://completelysecured.co.uk/",
    disciplines: ["E-commerce", "Website Design"],
    description:
      "E-commerce website design bringing bollard products and installation services together.",
    image: {
      src: "/images/projects/secured.webp",
      alt: "homepage preview of Completely Secured",
      width: PROJECT_SHOT.width,
      height: PROJECT_SHOT.height,
    },
  },
];

export const FOLDER_TITLE_LEAD = "Connected Digital Systems";
export const FOLDER_TITLE_TAIL = "Platforms";
export const FOLDER_DISCIPLINES =
  "HOSPITALITY · AI · MARKETPLACES · E-COMMERCE";
export const FOLDER_ESTABLISHED = "UK · EST. 2023";
