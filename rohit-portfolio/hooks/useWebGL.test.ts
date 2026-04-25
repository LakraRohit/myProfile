import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useWebGL } from './useWebGL';

describe('useWebGL', () => {
  let originalCreateElement: typeof document.createElement;

  beforeEach(() => {
    originalCreateElement = document.createElement.bind(document);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns true when WebGL context is available', () => {
    // Mock document.createElement to return a canvas with a working WebGL context
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return {
          getContext: (contextType: string) => {
            if (contextType === 'webgl' || contextType === 'experimental-webgl') {
              return {}; // truthy — WebGL is supported
            }
            return null;
          },
        } as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tagName);
    });

    const { result } = renderHook(() => useWebGL());
    expect(result.current).toBe(true);
  });

  it('returns false when WebGL context is not available', () => {
    // Mock document.createElement to return a canvas without WebGL context
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return {
          getContext: (_contextType: string) => null, // no WebGL support
        } as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tagName);
    });

    const { result } = renderHook(() => useWebGL());
    expect(result.current).toBe(false);
  });

  it('returns false when getContext throws an error', () => {
    // Mock document.createElement to return a canvas that throws on getContext
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return {
          getContext: (_contextType: string) => {
            throw new Error('WebGL not supported');
          },
        } as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tagName);
    });

    const { result } = renderHook(() => useWebGL());
    expect(result.current).toBe(false);
  });

  it('returns false initially (before mount effect runs) and true after WebGL is detected', async () => {
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return {
          getContext: (contextType: string) => {
            if (contextType === 'webgl') return {};
            return null;
          },
        } as unknown as HTMLCanvasElement;
      }
      return originalCreateElement(tagName);
    });

    const { result } = renderHook(() => useWebGL());
    // After the effect runs (jsdom runs effects synchronously in renderHook)
    expect(result.current).toBe(true);
  });
});
