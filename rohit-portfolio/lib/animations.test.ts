import { describe, it, expect } from 'vitest';
import {
  fadeSlideUp,
  staggerContainer,
  spotlightReveal,
  fadeIn,
  getReducedVariant,
} from './animations';

describe('animations', () => {
  describe('fadeSlideUp', () => {
    it('hidden state has opacity: 0', () => {
      expect(fadeSlideUp.hidden).toMatchObject({ opacity: 0 });
    });

    it('hidden state has y: 40', () => {
      expect(fadeSlideUp.hidden).toMatchObject({ y: 40 });
    });

    it('visible state has opacity: 1', () => {
      // visible is a function that accepts a custom index
      const visibleState =
        typeof fadeSlideUp.visible === 'function'
          ? fadeSlideUp.visible(0, {} as never)
          : fadeSlideUp.visible;
      expect(visibleState).toMatchObject({ opacity: 1 });
    });

    it('visible state has y: 0', () => {
      const visibleState =
        typeof fadeSlideUp.visible === 'function'
          ? fadeSlideUp.visible(0, {} as never)
          : fadeSlideUp.visible;
      expect(visibleState).toMatchObject({ y: 0 });
    });

    it('visible state with index 2 has a delay of 0.2', () => {
      const visibleState =
        typeof fadeSlideUp.visible === 'function'
          ? fadeSlideUp.visible(2, {} as never)
          : fadeSlideUp.visible;
      expect((visibleState as { transition: { delay: number } }).transition.delay).toBeCloseTo(0.2);
    });
  });

  describe('staggerContainer', () => {
    it('hidden state is an empty object', () => {
      expect(fadeSlideUp.hidden).toBeDefined();
      expect(staggerContainer.hidden).toEqual({});
    });

    it('visible state has transition.staggerChildren', () => {
      const visible = staggerContainer.visible as { transition: { staggerChildren: number } };
      expect(visible.transition).toBeDefined();
      expect(visible.transition.staggerChildren).toBeDefined();
      expect(typeof visible.transition.staggerChildren).toBe('number');
    });

    it('staggerChildren is 0.08', () => {
      const visible = staggerContainer.visible as { transition: { staggerChildren: number } };
      expect(visible.transition.staggerChildren).toBe(0.08);
    });
  });

  describe('spotlightReveal', () => {
    it('hidden state has opacity: 0', () => {
      expect(spotlightReveal.hidden).toMatchObject({ opacity: 0 });
    });

    it('hidden state has scale: 0.8', () => {
      expect(spotlightReveal.hidden).toMatchObject({ scale: 0.8 });
    });

    it('hidden state has blur filter', () => {
      expect(spotlightReveal.hidden).toMatchObject({ filter: 'blur(10px)' });
    });

    it('visible state has opacity: 1', () => {
      expect(spotlightReveal.visible).toMatchObject({ opacity: 1 });
    });

    it('visible state has scale: 1', () => {
      expect(spotlightReveal.visible).toMatchObject({ scale: 1 });
    });

    it('visible state has no blur', () => {
      expect(spotlightReveal.visible).toMatchObject({ filter: 'blur(0px)' });
    });
  });

  describe('fadeIn', () => {
    it('hidden state has opacity: 0', () => {
      expect(fadeIn.hidden).toMatchObject({ opacity: 0 });
    });

    it('visible state has opacity: 1', () => {
      expect(fadeIn.visible).toMatchObject({ opacity: 1 });
    });
  });

  describe('getReducedVariant', () => {
    it('returns the original variant when reduced motion is false', () => {
      const result = getReducedVariant(fadeSlideUp, false);
      expect(result).toBe(fadeSlideUp);
    });

    it('returns the original variant when reduced motion is null', () => {
      const result = getReducedVariant(fadeSlideUp, null);
      expect(result).toBe(fadeSlideUp);
    });

    it('returns a static variant when reduced motion is true', () => {
      const result = getReducedVariant(fadeSlideUp, true);
      // Static variant should have opacity: 1 in both hidden and visible states
      expect(result.hidden).toMatchObject({ opacity: 1 });
      expect(result.visible).toMatchObject({ opacity: 1 });
    });

    it('static variant has no y offset in hidden state', () => {
      const result = getReducedVariant(fadeSlideUp, true);
      expect(result.hidden).toMatchObject({ y: 0 });
    });

    it('static variant has zero-duration transition', () => {
      const result = getReducedVariant(fadeSlideUp, true);
      const visible = result.visible as { transition: { duration: number } };
      expect(visible.transition.duration).toBe(0);
    });
  });
});
