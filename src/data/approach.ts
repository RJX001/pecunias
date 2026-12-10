/**
 * Public studio process. Service pages that import these stages
 * share the same four steps. UK spelling throughout.
 */

export type ApproachStage = {
  title: string;
  body: readonly string[];
};

export const APPROACH_HEADING = "The Pecunia Approach";

export const APPROACH_INTRO = "We don't sell activity. We build for outcomes.";

export const APPROACH_SUPPORT =
  "Anyone can launch a campaign. Anyone can build a website. Anyone can generate content. The difference is whether those things actually contribute to growth. Our process starts with the commercial objective and works backwards.";

export const APPROACH_RAIL = [
  "Audit & Architecture",
  "Design & Prototyping",
  "Engineering & Integration",
  "Launch & Growth Loops",
] as const;

export const approachStages: readonly ApproachStage[] = [
  {
    title: "01 Audit & Architecture",
    body: [
      "We review the business, the offer, the customer journey and the systems already in place. We then set out how the website, campaigns and tools should fit together.",
    ],
  },
  {
    title: "02 Design & Prototyping",
    body: [
      "We develop the brand, content and interface as a prototype you can review before anything is engineered. The prototype makes the visitor path clear.",
    ],
  },
  {
    title: "03 Engineering & Integration",
    body: [
      "We engineer the websites and apps, and connect them with tracking, automations and the tools the business already uses. Each part is built for a role in the plan.",
    ],
  },
  {
    title: "04 Launch & Growth Loops",
    body: [
      "We launch the work, see how people use it, and refine it from that evidence. The review continues after launch.",
    ],
  },
];
