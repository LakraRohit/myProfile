"use client";

import React from "react";
import WebGLFallback from "./WebGLFallback";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * WebGL-aware ErrorBoundary.
 * Catches any errors thrown by Three.js / React Three Fiber children
 * (including WebGL context loss and shader compilation errors) and
 * renders the WebGLFallback component in their place.
 */
export class WebGLErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log WebGL errors for debugging without crashing the page
    console.warn("[WebGLErrorBoundary] Caught error:", error.message, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <WebGLFallback />;
    }
    return this.props.children;
  }
}

export default WebGLErrorBoundary;
