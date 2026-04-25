import { useState, useEffect } from 'react';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

/**
 * Detects WebGL support on mount via a canvas context check.
 * Returns true if WebGL is available, false otherwise.
 * Defaults to false during SSR (server-side rendering).
 */
export function useWebGL(): boolean {
  const [isSupported, setIsSupported] = useState<boolean>(false);

  useEffect(() => {
    setIsSupported(checkWebGLSupport());
  }, []);

  return isSupported;
}
