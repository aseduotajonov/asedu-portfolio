"use client";

import { Component, type ReactNode } from "react";
import { ui } from "@/content/ui";

/**
 * Keeps the page alive when the 3D desk fails. React Three Fiber rethrows any scene error,
 * including "Error creating WebGL context" on browsers without WebGL, to its parent; without
 * this boundary that takes down the whole page. The chapters keep working without the desk.
 */
export default class DeskBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <p className="desk-nowebgl">{ui.noWebgl}</p> : this.props.children;
  }
}
