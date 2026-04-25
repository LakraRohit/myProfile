import { useState, useEffect } from 'react';

/**
 * Uses IntersectionObserver to track which section is most visible in the viewport.
 * Returns the ID string of the currently active section.
 *
 * @param sectionIds - Array of section element IDs to observe
 * @param threshold - Intersection threshold (default: 0.5)
 */
export function useActiveSection(
  sectionIds: string[],
  threshold: number = 0.5
): string {
  const [activeSection, setActiveSection] = useState<string>(
    sectionIds[0] ?? ''
  );

  useEffect(() => {
    if (sectionIds.length === 0) return;

    // Track intersection ratios to find the most visible section
    const intersectionRatios = new Map<string, number>(
      sectionIds.map((id) => [id, 0])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          intersectionRatios.set(entry.target.id, entry.intersectionRatio);
        });

        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let mostVisible = activeSection;

        intersectionRatios.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            mostVisible = id;
          }
        });

        if (maxRatio > 0) {
          setActiveSection(mostVisible);
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1.0],
        rootMargin: '0px',
      }
    );

    // Observe all sections
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(','), threshold]);

  return activeSection;
}
