import { z } from "zod";

/**
 * `?service=0..5` selects the first six labels, in this order.
 * "Not sure yet" stays available and is not an indexed query value.
 */
export const SERVICE_OPTIONS = [
  "Websites & Apps",
  "Branding & Content",
  "Advertising & Campaigns",
  "Search Engine Optimisation",
  "AI Engineering & Automation",
  "EPOS & CRM",
  "Not sure yet",
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

/** Older enquiry labels, rewritten to the current option before enum validation. */
const LEGACY_SERVICE_LABELS: Record<string, ServiceOption> = {
  "Premium Website and App": "Websites & Apps",
  "Premium Website Design": "Websites & Apps",
  "Premium Websites & Apps": "Websites & Apps",
  "Website & App Design": "Websites & Apps",
  "Website Development": "Websites & Apps",
  "Marketplace & Store Setup": "Websites & Apps",
  "Bespoke Branding & Creative Content": "Branding & Content",
  "Organic Growth & Content": "Branding & Content",
  "Branding & Content Creation": "Branding & Content",
  "Creative Services": "Branding & Content",
  "Strategic Advertising & Campaigns": "Advertising & Campaigns",
  "Paid Growth": "Advertising & Campaigns",
  "Paid Advertising & Campaigns": "Advertising & Campaigns",
  "Paid Advertising": "Advertising & Campaigns",
  "Digital Marketing": "Advertising & Campaigns",
  "SEO & AI Search Visibility": "Search Engine Optimisation",
  "Search Visibility & SEO": "Search Engine Optimisation",
  "Intelligent AI & Business Automation": "AI Engineering & Automation",
  "AI, Automation & CRM": "AI Engineering & Automation",
  "AI & Business Automation": "AI Engineering & Automation",
  "App Development": "AI Engineering & Automation",
  "Tailored EPOS & CRM Systems": "EPOS & CRM",
  "EPOS & CRM Systems": "EPOS & CRM",
  "Not sure yet": "Not sure yet",
};

function canonicalServiceLabel(value: string): string {
  return Object.hasOwn(LEGACY_SERVICE_LABELS, value)
    ? LEGACY_SERVICE_LABELS[value]
    : value;
}

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  businessName: z.string().trim().max(160).default(""),
  // Trim before z.email(): Zod 4 runs the format check before a later .trim().
  // 254 is the practical maximum length of an email address.
  email: z.string().trim().pipe(z.email().max(254)),
  mobile: z.string().trim().max(40).default(""),
  // Map stored labels before the enum. The parsed value is the current label.
  service: z
    .string()
    .trim()
    .transform(canonicalServiceLabel)
    .pipe(z.enum(SERVICE_OPTIONS)),
  details: z.string().trim().max(4000).default(""),
  socialLinks: z.string().trim().max(2000).default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;
