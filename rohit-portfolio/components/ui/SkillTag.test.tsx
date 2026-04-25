import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SkillTag } from './SkillTag';
import type { SkillCategory } from '@/data/resume';

// Mock framer-motion to avoid animation issues in jsdom
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  return {
    ...actual,
    motion: {
      ...actual.motion,
      span: ({ children, className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
        <span className={className} {...props}>{children}</span>
      ),
    },
  };
});

describe('SkillTag', () => {
  it('renders the skill name', () => {
    render(<SkillTag name="React.js" category="Web Development" index={0} />);
    expect(screen.getByText('React.js')).toBeInTheDocument();
  });

  it('applies the neon-border-cyan class for Programming Languages category', () => {
    render(<SkillTag name="Java" category="Programming Languages" index={0} />);
    const tag = screen.getByText('Java');
    expect(tag.className).toContain('neon-border-cyan');
  });

  it('applies the neon-text-cyan class for Programming Languages category', () => {
    render(<SkillTag name="Java" category="Programming Languages" index={0} />);
    const tag = screen.getByText('Java');
    expect(tag.className).toContain('neon-text-cyan');
  });

  it('applies the neon-border-magenta class for Web Development category', () => {
    render(<SkillTag name="React.js" category="Web Development" index={0} />);
    const tag = screen.getByText('React.js');
    expect(tag.className).toContain('neon-border-magenta');
  });

  it('applies the neon-text-magenta class for Web Development category', () => {
    render(<SkillTag name="React.js" category="Web Development" index={0} />);
    const tag = screen.getByText('React.js');
    expect(tag.className).toContain('neon-text-magenta');
  });

  it('applies the neon-border-amber class for Databases category', () => {
    render(<SkillTag name="MongoDB" category="Databases" index={0} />);
    const tag = screen.getByText('MongoDB');
    expect(tag.className).toContain('neon-border-amber');
  });

  it('applies the neon-text-amber class for Databases category', () => {
    render(<SkillTag name="MongoDB" category="Databases" index={0} />);
    const tag = screen.getByText('MongoDB');
    expect(tag.className).toContain('neon-text-amber');
  });

  it('applies cyan classes for Tools & Applications category', () => {
    render(<SkillTag name="Git" category="Tools & Applications" index={0} />);
    const tag = screen.getByText('Git');
    expect(tag.className).toContain('neon-text-cyan');
    expect(tag.className).toContain('neon-border-cyan');
  });

  it('applies magenta classes for Skills & Concepts category', () => {
    render(<SkillTag name="OOPs" category="Skills & Concepts" index={0} />);
    const tag = screen.getByText('OOPs');
    expect(tag.className).toContain('neon-text-magenta');
    expect(tag.className).toContain('neon-border-magenta');
  });

  it('applies amber classes for Additional Proficiencies category', () => {
    render(<SkillTag name="System Design" category="Additional Proficiencies" index={0} />);
    const tag = screen.getByText('System Design');
    expect(tag.className).toContain('neon-text-amber');
    expect(tag.className).toContain('neon-border-amber');
  });

  it('applies cyan classes for Non-Technical Skills category', () => {
    render(<SkillTag name="Problem Solving" category="Non-Technical Skills" index={0} />);
    const tag = screen.getByText('Problem Solving');
    expect(tag.className).toContain('neon-text-cyan');
    expect(tag.className).toContain('neon-border-cyan');
  });
});
