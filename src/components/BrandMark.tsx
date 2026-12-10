/**
 * Official lockup: PECUNIA, a solid circle, STUDIOS.
 * No period and no middle-dot character.
 */
export type BrandMarkTone = "auto" | "light" | "dark";

type BrandMarkProps = {
  tone?: BrandMarkTone;
};

export function BrandMark({ tone = "auto" }: BrandMarkProps) {
  return (
    <span className="brand-mark" data-tone={tone} aria-label="Pecunia Studios">
      <span aria-hidden="true">PECUNIA</span>
      <span className="brand-mark-dot" aria-hidden="true" />
      <span aria-hidden="true">STUDIOS</span>
    </span>
  );
}
