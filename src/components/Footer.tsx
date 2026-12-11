import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { FOOTER } from "@/data/homepage-copy";

const FOOTER_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#studio", label: "Studio" },
  { href: "/#contact", label: "Contact" },
] as const;

const LINK = "no-underline underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="site-footer border-t border-line px-[var(--pad)] py-10 text-[13px] leading-[1.7] text-fg">
      <div className="mx-auto grid max-w-[var(--maxw)] gap-8 md:grid-cols-[1.3fr_1fr] md:items-start md:gap-12">
        <div>
          <p className="m-0 text-[15px] leading-none">
            <Link
              href="/"
              aria-label="Pecunia Studios"
              className="site-footer-brand inline-flex no-underline"
            >
              <BrandMark />
            </Link>
          </p>
          <p className="mt-4 mb-0 max-w-[36ch] text-fg-dim">{FOOTER.descriptor}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${LINK} inline-flex min-h-11 items-center`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href="/#scoped-enquiry" className="ps-button mt-4">
            Start a project
          </a>
        </nav>
      </div>

      <p className="mx-auto mt-10 mb-0 max-w-[var(--maxw)] text-fg-dim">
        {FOOTER.copyright}
      </p>
    </footer>
  );
}
