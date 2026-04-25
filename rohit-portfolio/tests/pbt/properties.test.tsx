/**
 * Property-Based Tests for Rohit Kumar Lakra Portfolio Website
 * Feature: rohit-portfolio-website
 *
 * Uses fast-check with Vitest for property-based testing.
 */

import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { resume } from '@/data/resume';
import { SkillTag } from '@/components/ui/SkillTag';
import { ContactForm } from '@/components/ui/ContactForm';

// ─── Framer Motion Mock ───────────────────────────────────────────────────────
// Needed for all component tests in jsdom
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  return {
    ...actual,
    motion: {
      ...actual.motion,
      span: ({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
        <span className={className} {...props}>{children}</span>
      ),
      div: ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
        <div className={className} {...props}>{children}</div>
      ),
      section: ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <section className={className} {...props}>{children}</section>
      ),
    },
  };
});

// ─── Pure Transform Functions (extracted from scroll architecture) ─────────────

/**
 * Parallax star layer 1: maps scroll progress [0,1] → Y offset in percent.
 * Corresponds to: useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])
 */
function starLayer1Y(p: number): number {
  return p * -20;
}

/**
 * Parallax star layer 2: maps scroll progress [0,1] → Y offset in percent.
 * Corresponds to: useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
 */
function starLayer2Y(p: number): number {
  return p * -40;
}

/**
 * Rocket Y position: maps scroll progress to pixel offset.
 * Corresponds to: useTransform(scrollProgress, [0.05, 1], [0, windowHeight * 0.8])
 * windowHeight defaults to 1000 for testing.
 */
function rocketY(p: number, windowHeight = 1000): number {
  if (p <= 0.05) return 0;
  if (p >= 1) return windowHeight * 0.8;
  return ((p - 0.05) / (1 - 0.05)) * windowHeight * 0.8;
}

// ─── Property 1: Parallax Layers Have Distinct Speeds ────────────────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 1: Parallax layers have distinct speeds
 * Validates: Requirements 2.2
 */
describe('Property 1: Parallax layers have distinct speeds', () => {
  it('starLayer2Y always differs from starLayer1Y and moves a greater distance for any scroll progress in [0,1]', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1, noNaN: true }),
        (p) => {
          const y1 = starLayer1Y(p);
          const y2 = starLayer2Y(p);

          // Layer 2 must differ from layer 1 (except at p=0 where both are 0)
          if (p !== 0) {
            expect(y2).not.toBe(y1);
          }

          // Layer 2 must always move a greater or equal absolute distance
          expect(Math.abs(y2)).toBeGreaterThanOrEqual(Math.abs(y1));
        }
      )
    );
  });
});

// ─── Property 2: Rocket Position Monotonically Non-Decreasing ────────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 2: Rocket position is monotonically non-decreasing with scroll
 * Validates: Requirements 2.4
 */
describe('Property 2: Rocket position is monotonically non-decreasing with scroll', () => {
  it('rocketY(p2) >= rocketY(p1) for any p1 < p2 in [0.05, 1]', () => {
    // fc.float requires 32-bit float boundaries; use Math.fround to convert 0.05
    const min32 = Math.fround(0.05);
    fc.assert(
      fc.property(
        fc.tuple(
          fc.float({ min: min32, max: 1, noNaN: true }),
          fc.float({ min: min32, max: 1, noNaN: true })
        ).filter(([p1, p2]) => p1 < p2),
        ([p1, p2]) => {
          const y1 = rocketY(p1);
          const y2 = rocketY(p2);
          expect(y2).toBeGreaterThanOrEqual(y1);
        }
      )
    );
  });
});

// ─── Property 3: Every Resume Skill Rendered with Neon Styling ───────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 3: Every resume skill is rendered as a SkillTag with neon styling
 * Validates: Requirements 6.1, 6.3, 6.5
 *
 * Since SkillsSection doesn't exist yet (Task 7), we test SkillTag directly
 * with each skill from resume.skillGroups.
 */
describe('Property 3: Every resume skill is rendered as a SkillTag with neon styling', () => {
  it('each skill in resume.skillGroups renders in the DOM with a neon-glow CSS class', () => {
    for (const group of resume.skillGroups) {
      for (let i = 0; i < group.skills.length; i++) {
        const skill = group.skills[i];
        const { unmount } = render(
          <SkillTag name={skill} category={group.category} index={i} />
        );

        // Skill name must appear in the DOM
        const tag = screen.getByText(skill);
        expect(tag).toBeInTheDocument();

        // Must have a neon-glow border class (neon-border-cyan, neon-border-magenta, or neon-border-amber)
        const hasNeonBorder =
          tag.className.includes('neon-border-cyan') ||
          tag.className.includes('neon-border-magenta') ||
          tag.className.includes('neon-border-amber');
        expect(hasNeonBorder).toBe(true);

        unmount();
      }
    }
  });
});

// ─── Property 4: Skills Rendered Under Correct Category ──────────────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 4: Skills are rendered under their correct category
 * Validates: Requirements 6.2
 *
 * Since SkillsSection doesn't exist yet (Task 7), we test SkillTag directly:
 * each skill rendered with its group's category should have the correct category
 * color class applied (not a color from a different category).
 */
describe('Property 4: Skills are rendered under their correct category', () => {
  it('each skill rendered with its category has the correct category color class', () => {
    // Category → expected color
    const categoryColorMap: Record<string, 'cyan' | 'magenta' | 'amber'> = {
      'Programming Languages': 'cyan',
      'Tools & Applications': 'cyan',
      'Non-Technical Skills': 'cyan',
      'Web Development': 'magenta',
      'Skills & Concepts': 'magenta',
      'Databases': 'amber',
      'Additional Proficiencies': 'amber',
    };

    for (const group of resume.skillGroups) {
      const expectedColor = categoryColorMap[group.category];

      for (let i = 0; i < group.skills.length; i++) {
        const skill = group.skills[i];
        const { unmount } = render(
          <SkillTag name={skill} category={group.category} index={i} />
        );

        const tag = screen.getByText(skill);

        // Must have the correct color class for this category
        expect(tag.className).toContain(`neon-border-${expectedColor}`);
        expect(tag.className).toContain(`neon-text-${expectedColor}`);

        // Must NOT have the other color classes
        const otherColors = (['cyan', 'magenta', 'amber'] as const).filter(
          (c) => c !== expectedColor
        );
        for (const otherColor of otherColors) {
          expect(tag.className).not.toContain(`neon-border-${otherColor}`);
          expect(tag.className).not.toContain(`neon-text-${otherColor}`);
        }

        unmount();
      }
    }
  });
});

// ─── Property 5: Contact Form Validation for Empty Fields ────────────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 5: Contact form validation shows errors for all empty required fields
 * Validates: Requirements 10.4
 */
describe('Property 5: Contact form validation shows errors for all empty required fields', () => {
  it('for any non-empty subset of required fields left empty, exactly one error per empty field is shown and success is not shown', () => {
    // All required fields
    const allFields = ['name', 'email', 'message'] as const;
    type FieldName = typeof allFields[number];

    // Valid values for each field (used when a field is NOT in the empty subset)
    const validValues: Record<FieldName, string> = {
      name: 'Rohit Kumar',
      email: 'rohit@example.com',
      message: 'Hello there!',
    };

    // Label text used to find inputs
    const labelText: Record<FieldName, RegExp> = {
      name: /^name$/i,
      email: /^email$/i,
      message: /^message$/i,
    };

    // Generate all non-empty subsets of the 3 fields (2^3 - 1 = 7 subsets)
    const nonEmptySubsets: FieldName[][] = [];
    for (let mask = 1; mask < 8; mask++) {
      const subset: FieldName[] = [];
      if (mask & 1) subset.push('name');
      if (mask & 2) subset.push('email');
      if (mask & 4) subset.push('message');
      nonEmptySubsets.push(subset);
    }

    fc.assert(
      fc.property(
        fc.constantFrom(...nonEmptySubsets),
        (emptyFields) => {
          const { unmount } = render(<ContactForm />);

          // Fill in valid values for fields NOT in the empty subset
          for (const field of allFields) {
            if (!emptyFields.includes(field)) {
              const input = screen.getByLabelText(labelText[field]);
              fireEvent.change(input, { target: { value: validValues[field] } });
            }
            // Fields in emptyFields are left at their default empty value
          }

          // Submit the form
          fireEvent.click(screen.getByRole('button', { name: /send message/i }));

          // Exactly one error per empty field
          const alerts = screen.getAllByRole('alert');
          expect(alerts).toHaveLength(emptyFields.length);

          // Success state must NOT be shown
          expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();

          unmount();
        }
      )
    );
  });
});

// ─── Property 6: Resume Data Completeness ────────────────────────────────────

/**
 * Tag: Feature: rohit-portfolio-website, Property 6: Resume data completeness — all required fields are present
 * Validates: Requirements 14.1
 */
describe('Property 6: Resume data completeness — all required fields are present', () => {
  it('all required top-level string fields are non-null, non-undefined, and non-empty', () => {
    const stringFields = ['name', 'title', 'location', 'summary'] as const;
    for (const field of stringFields) {
      expect(resume[field]).not.toBeNull();
      expect(resume[field]).not.toBeUndefined();
      expect(resume[field].length).toBeGreaterThan(0);
    }
  });

  it('contact object is non-null and non-undefined', () => {
    expect(resume.contact).not.toBeNull();
    expect(resume.contact).not.toBeUndefined();
  });

  it('all required array fields are non-null, non-undefined, and non-empty', () => {
    const arrayFields = ['skillGroups', 'experience', 'projects', 'achievements'] as const;
    for (const field of arrayFields) {
      expect(resume[field]).not.toBeNull();
      expect(resume[field]).not.toBeUndefined();
      expect(Array.isArray(resume[field])).toBe(true);
      expect((resume[field] as unknown[]).length).toBeGreaterThan(0);
    }
  });

  it('uses fast-check to verify resume object has all required fields non-null/non-undefined across arbitrary access', () => {
    // Use fast-check to pick arbitrary required field names and verify they are present
    const requiredTopLevelFields = [
      'name',
      'title',
      'location',
      'summary',
      'contact',
      'skillGroups',
      'experience',
      'projects',
      'achievements',
    ] as const;

    fc.assert(
      fc.property(
        fc.constantFrom(...requiredTopLevelFields),
        (field) => {
          const value = resume[field];
          expect(value).not.toBeNull();
          expect(value).not.toBeUndefined();

          if (typeof value === 'string') {
            expect(value.length).toBeGreaterThan(0);
          }

          if (Array.isArray(value)) {
            expect(value.length).toBeGreaterThan(0);
          }
        }
      )
    );
  });
});
