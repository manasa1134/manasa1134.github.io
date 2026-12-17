import { Component, type ReactNode } from "react";

/** Keeps the page usable when WebGL is unavailable: the 3D layer simply disappears. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}