import type { Metadata } from "next";
import {
  Fraunces,
  IBM_Plex_Mono,
  Montserrat,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ThemeProvider, themeInitScript } from "@/components/theme/ThemeProvider";
import "./globals.css";

const logo = Montserrat({
  subsets: ["latin"],
  display: "swap",
  weight: ["800", "900"],
  variable: "--font-logo",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const serif = Fraunces({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono",
});

const TITLE = "Website Design, Apps & Digital Marketing · Pecunia Studios";
const DESCRIPTION =
  "Websites, apps, branding, advertising, SEO, automation and EPOS & CRM systems. Talk to Pecunia Studios about your next business or personal project.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pecuniastudios.co.uk"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Pecunia Studios",
    locale: "en_GB",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${logo.variable} ${sans.variable} ${serif.variable} ${mono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className="min-h-full bg-bg font-sans text-fg antialiased">
        <ThemeProvider>
          <ScrollToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
