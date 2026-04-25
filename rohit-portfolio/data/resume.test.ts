import { describe, it, expect } from 'vitest';
import { resume, type SkillCategory } from './resume';

describe('resume data', () => {
  describe('required top-level fields', () => {
    it('has a non-empty name', () => {
      expect(resume.name).toBeTruthy();
      expect(typeof resume.name).toBe('string');
      expect(resume.name.length).toBeGreaterThan(0);
    });

    it('has a non-empty title', () => {
      expect(resume.title).toBeTruthy();
      expect(typeof resume.title).toBe('string');
      expect(resume.title.length).toBeGreaterThan(0);
    });

    it('has a non-empty location', () => {
      expect(resume.location).toBeTruthy();
      expect(typeof resume.location).toBe('string');
      expect(resume.location.length).toBeGreaterThan(0);
    });

    it('has a non-empty summary', () => {
      expect(resume.summary).toBeTruthy();
      expect(typeof resume.summary).toBe('string');
      expect(resume.summary.length).toBeGreaterThan(0);
    });

    it('has a non-null contact object', () => {
      expect(resume.contact).not.toBeNull();
      expect(resume.contact).not.toBeUndefined();
    });

    it('has a non-empty skillGroups array', () => {
      expect(Array.isArray(resume.skillGroups)).toBe(true);
      expect(resume.skillGroups.length).toBeGreaterThan(0);
    });

    it('has a non-empty experience array', () => {
      expect(Array.isArray(resume.experience)).toBe(true);
      expect(resume.experience.length).toBeGreaterThan(0);
    });

    it('has a non-empty projects array', () => {
      expect(Array.isArray(resume.projects)).toBe(true);
      expect(resume.projects.length).toBeGreaterThan(0);
    });

    it('has a non-empty achievements array', () => {
      expect(Array.isArray(resume.achievements)).toBe(true);
      expect(resume.achievements.length).toBeGreaterThan(0);
    });
  });

  describe('contact info fields', () => {
    it('has all required contact fields present and non-null', () => {
      expect(resume.contact.email).not.toBeNull();
      expect(resume.contact.email).not.toBeUndefined();
      expect(resume.contact.phone).not.toBeNull();
      expect(resume.contact.phone).not.toBeUndefined();
      expect(resume.contact.linkedinUrl).not.toBeNull();
      expect(resume.contact.linkedinUrl).not.toBeUndefined();
      expect(resume.contact.githubUrl).not.toBeNull();
      expect(resume.contact.githubUrl).not.toBeUndefined();
      expect(resume.contact.leetcodeUrl).not.toBeNull();
      expect(resume.contact.leetcodeUrl).not.toBeUndefined();
      expect(resume.contact.profilePhotoUrl).not.toBeNull();
      expect(resume.contact.profilePhotoUrl).not.toBeUndefined();
    });
  });

  describe('skill groups', () => {
    const expectedCategories: SkillCategory[] = [
      'Programming Languages',
      'Web Development',
      'Databases',
      'Tools & Applications',
      'Skills & Concepts',
      'Additional Proficiencies',
      'Non-Technical Skills',
    ];

    it('has exactly 7 skill categories', () => {
      expect(resume.skillGroups.length).toBe(7);
    });

    it.each(expectedCategories)('contains the "%s" category', (category) => {
      const found = resume.skillGroups.find((g) => g.category === category);
      expect(found).toBeDefined();
    });

    it('each skill group has a non-empty skills array', () => {
      for (const group of resume.skillGroups) {
        expect(Array.isArray(group.skills)).toBe(true);
        expect(group.skills.length).toBeGreaterThan(0);
      }
    });

    it('each skill in every group is a non-empty string', () => {
      for (const group of resume.skillGroups) {
        for (const skill of group.skills) {
          expect(typeof skill).toBe('string');
          expect(skill.length).toBeGreaterThan(0);
        }
      }
    });
  });

  describe('projects', () => {
    it('has exactly 1 project with featured: true', () => {
      const featuredProjects = resume.projects.filter((p) => p.featured === true);
      expect(featuredProjects.length).toBe(1);
    });

    it('the featured project is Graph Query System-AI', () => {
      const featured = resume.projects.find((p) => p.featured === true);
      expect(featured).toBeDefined();
      expect(featured!.name).toBe('Graph Query System-AI');
    });

    it('each project has required fields', () => {
      for (const project of resume.projects) {
        expect(project.name).toBeTruthy();
        expect(project.date).toBeTruthy();
        expect(Array.isArray(project.bullets)).toBe(true);
        expect(project.bullets.length).toBeGreaterThan(0);
        expect(project.githubUrl).not.toBeNull();
        expect(project.githubUrl).not.toBeUndefined();
        expect(typeof project.featured).toBe('boolean');
      }
    });

    it('has 4 projects total', () => {
      expect(resume.projects.length).toBe(4);
    });
  });

  describe('experience', () => {
    it('has 2 experience entries', () => {
      expect(resume.experience.length).toBe(2);
    });

    it('each experience entry has required fields', () => {
      for (const entry of resume.experience) {
        expect(entry.company).toBeTruthy();
        expect(entry.role).toBeTruthy();
        expect(entry.startDate).toBeTruthy();
        expect(entry.endDate).toBeTruthy();
        expect(Array.isArray(entry.bullets)).toBe(true);
        expect(entry.bullets.length).toBeGreaterThan(0);
        expect(['startup', 'internship']).toContain(entry.type);
      }
    });

    it('contains First Harvests as a startup entry', () => {
      const startup = resume.experience.find((e) => e.type === 'startup');
      expect(startup).toBeDefined();
      expect(startup!.company).toBe('First Harvests');
    });

    it('contains SPY D TECHNOLOGY as an internship entry', () => {
      const internship = resume.experience.find((e) => e.type === 'internship');
      expect(internship).toBeDefined();
      expect(internship!.company).toBe('SPY D TECHNOLOGY PVT LTD');
    });
  });

  describe('achievements', () => {
    it('has at least 1 achievement', () => {
      expect(resume.achievements.length).toBeGreaterThan(0);
    });

    it('each achievement has required fields', () => {
      for (const achievement of resume.achievements) {
        expect(achievement.title).toBeTruthy();
        expect(achievement.organization).toBeTruthy();
        expect(achievement.description).toBeTruthy();
        expect(achievement.highlight).toBeTruthy();
      }
    });

    it('contains the TATA achievement', () => {
      const tata = resume.achievements.find((a) =>
        a.organization.toUpperCase().includes('TATA')
      );
      expect(tata).toBeDefined();
    });
  });
});
