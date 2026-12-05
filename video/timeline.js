// One timeline drives the picture (compose.js) and the soundtrack (sound.mjs).
// `s` is a time in the raw screen recording (video/.cache/take.mov); events were measured from it.
export const FPS = 30
export const WIDTH = 1440
export const HEIGHT = 932

export const CLIP_START = 0.9 // first recording second used
export const CLIP_END = 17.3
export const INTRO = 1.2 // seconds the screen rises before the recording plays
export const OUTRO = 0.6
export const DURATION = INTRO + (CLIP_END - CLIP_START) + OUTRO
export const FRAME_COUNT = Math.round((CLIP_END - CLIP_START) * FPS) // frames/0001.jpg ...

export const toOutput = s => s - CLIP_START + INTRO
export const toSource = t => Math.min(CLIP_END, Math.max(CLIP_START, t - INTRO + CLIP_START))

export const events = {
  settingsOpen: 1.65,
  typing: [2.86, 2.94, 3.02, 3.1],
  closeClick: 5.8,
  settingsClose: 5.87,
  keysIn: 7.1,
  keys: [7.45, 7.57, 7.69],
  keysUp: 8.1,
  keysOut: 8.8,
  quits: [7.93, 8.0, 8.07, 8.1], // two Chrome windows, two Finder windows
  prompt: 8.62,
  deleteClick: 12.25,
  deleted: 12.3,
  kept: 12.85,
  settingsReopen: 15.87,
}

// Where things are on the recorded screen, as fractions of its width and height.
export const regions = {
  settings: { x: 0.5, y: 0.41 },
  calculatorRow: { x0: 0.364, y0: 0.264, x1: 0.636, y1: 0.302 },
  sheet: { x: 0.45, y: 0.43 },
  calculator: { x0: 0.678, y0: 0.34, x1: 0.84, y1: 0.778 },
}

// Camera framing over the screen: [source time, centre x, centre y, zoom]. Holds between keys.
export const shots = [
  [0, 0.5, 0.5, 1],
  [1.8, 0.5, 0.5, 1],
  [2.6, 0.5, 0.41, 1.55],
  [5.6, 0.5, 0.41, 1.55],
  [6.4, 0.5, 0.52, 1],
  [8.75, 0.5, 0.52, 1],
  [9.5, 0.45, 0.43, 1.6],
  [12.35, 0.45, 0.43, 1.6],
  [13.1, 0.5, 0.5, 1.05],
  [13.5, 0.5, 0.5, 1.05],
  [14.3, 0.66, 0.53, 1.35],
  [15.6, 0.66, 0.53, 1.35],
  [16.4, 0.55, 0.45, 1.2],
  [99, 0.55, 0.45, 1.2],
]
