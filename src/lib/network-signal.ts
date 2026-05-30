"use client";

import * as React from "react";

/**
 * Shared signal that lets any page momentarily intensify the global network
 * background (e.g. active games, successful mints, fast scroll). Values decay
 * back toward the idle baseline automatically.
 */
let intensity = 0;
const listeners = new Set<() => void>();

/** Pulse the background; `amount` 0..1, decays over ~1.5s. */
export function pulseNetwork(amount = 0.6) {
  intensity = Math.min(1, intensity + amount);
  listeners.forEach((l) => l());
}

export function getNetworkIntensity() {
  return intensity;
}

export function decayNetwork(dt: number) {
  intensity = Math.max(0, intensity - dt * 0.0009);
}

export function useNetworkPulse() {
  return React.useCallback((amount?: number) => pulseNetwork(amount), []);
}
