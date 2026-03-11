/**
 * Mock data for aquarium features (localhost-only benchmark, no backend).
 */

export const MOCK_FILTER_ON = false;
export const MOCK_SCUM_LEVEL = 0; // 0–1, increases when filter off

export const MOCK_ORANGE_FISH = {
  position: [2.5, -0.8, 1.2] as [number, number, number],
  scale: 0.4,
};

export const MOCK_BLUE_FISH = {
  position: [0, 0, 0] as [number, number, number],
  scale: 0.5,
  wriggleUntil: 0, // timestamp for click animation
};

export const MOCK_PLANT = {
  position: [2.2, -1.1, 1.5] as [number, number, number],
  swayPhase: 0,
  dragOffset: null as [number, number, number] | null,
};

export const MOCK_PEBBLES = {
  count: 24,
  spread: 3.5,
};

export const MOCK_WATER = {
  level: 1.2,
  waveSpeed: 0.5,
  bubbleCount: 30,
};
