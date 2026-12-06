/**
 * Shared, mutable scroll state for the hero galaxy. The pinned hero timeline
 * (GSAP) writes these values; the Three.js scene reads them every frame.
 *  focus  0 → 1 : galaxy moves from the hero corner to full screen
 *  recede 0 → 1 : galaxy drifts back so the landing surface can rise
 */
export const galaxyState = { focus: 0, recede: 0 };
