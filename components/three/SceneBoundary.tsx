"use client";

import { Component, type ReactNode } from "react";

/**
 * Contains any WebGL failure (lost context, a texture that won't load, an
 * unsupported driver) to the 3D layer. The page keeps working and the
 * CSS/SVG fallback underneath simply stays visible.
 */
export class SceneBoundary extends Component<{ children: ReactNode; onError?: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== "production") console.warn("[3D] scene disabled:", error);
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
