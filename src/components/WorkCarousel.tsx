import type { CaseStudy } from "@/data/work";

type WorkCarouselProps = {
  studies: readonly CaseStudy[];
};

/**
 * Superseded by the #work hero archive.
 * Kept so existing imports do not render a second scene.
 */
export function WorkCarousel({ studies }: WorkCarouselProps) {
  void studies;
  return null;
}
