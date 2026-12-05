// Synthesizes the demo soundtrack from the timeline and writes a 48 kHz stereo WAV.
import { writeFileSync } from 'node:fs'
import { DURATION, events as E, toOutput } from './timeline.js'

const RATE = 48000
const length = Math.ceil(DURATION * RATE)
const left = new Float32Array(length)
const right = new Float32Array(length)

// Seeded noise keeps every render identical.
let seed = 7
const noise = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32) * 2 - 1

function add(t, duration, pan, sample) {
  const start = Math.round(t * RATE)
  const end = Math.min(length, start + Math.round(duration * RATE))
  for (let i = Math.max(0, start); i < end; i++) {
    const v = sample((i - start) / RATE)
    left[i] += v * (1 - pan) * 0.9
    right[i] += v * (1 + pan) * 0.9
  }
}

function filteredNoise(t, duration, pan, gain, cutoff, envelope) {
  let low = 0
  add(t, duration, pan, x => {
    const c = cutoff(x / duration)
    low += (noise() - low) * Math.min(1, (2 * Math.PI * c) / RATE)
    return low * gain * envelope(x / duration)
  })
}

const tone = (t, duration, pan, gain, freq, decay) =>
  add(t, duration, pan, x => Math.sin(2 * Math.PI * freq(x) * x) * gain * Math.exp(-x / decay))

const click = (t, gain = 0.35, pan = 0.1) => {
  filteredNoise(t, 0.02, pan, gain, () => 9000, p => (1 - p) ** 3)
  tone(t, 0.03, pan, gain * 0.5, () => 2200, 0.006)
}
const keyDown = (t, pan) => {
  tone(t, 0.09, pan, 0.55, () => 150, 0.025)
  filteredNoise(t, 0.035, pan, 0.6, () => 6000, p => (1 - p) ** 2)
  tone(t + 0.004, 0.03, pan, 0.18, () => 3100, 0.005)
}
const keyUp = (t, pan) => filteredNoise(t, 0.025, pan, 0.25, () => 5000, p => (1 - p) ** 2)
const whoosh = (t, duration, gain, pan, from, to) =>
  filteredNoise(t, duration, pan, gain, p => from + (to - from) * p, p => Math.sin(Math.PI * p) ** 2)
const pop = (t, gain = 0.3) => tone(t, 0.18, 0, gain, x => 520 + 1800 * x, 0.05)
const ding = (t) => {
  tone(t, 1.4, -0.1, 0.16, () => 1046.5, 0.35)
  tone(t, 1.4, 0.1, 0.1, () => 1568, 0.25)
  tone(t, 1.4, 0, 0.05, () => 2093, 0.18)
}
const chime = (t) => [523.25, 659.25, 783.99].forEach((f, i) => tone(t + i * 0.085, 1.2, (i - 1) * 0.3, 0.12, () => f, 0.3))

// Music bed: 96 BPM, Fmaj7 - Am7 - Dm9 - Cmaj7 on a soft electric piano, with bass, kick and hats from bar two.
const BEAT = 60 / 96
const BAR = BEAT * 4
const hz = midi => 440 * 2 ** ((midi - 69) / 12)
const chords = [
  { bass: 41, notes: [53, 57, 60, 64] },
  { bass: 45, notes: [57, 60, 64, 67] },
  { bass: 38, notes: [53, 57, 60, 64] },
  { bass: 36, notes: [55, 59, 60, 64] },
]
const music = (x, total) => Math.min(1, x / 1.0, (total - x) / 1.4)
const piano = (t, midi, gain) => add(t, 2.4, (midi % 7 - 3) * 0.08, x => {
  const f = hz(midi)
  const tone = Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x) + 0.08 * Math.sin(6 * Math.PI * f * x)
  return tone * gain * Math.min(1, x / 0.006) * Math.exp(-x / 0.85) * (1 + 0.08 * Math.sin(2 * Math.PI * 4.5 * x)) * music(t + x, DURATION)
})
const bass = (t, midi) => add(t, 0.9, 0, x => {
  const f = hz(midi)
  return (Math.sin(2 * Math.PI * f * x) + 0.25 * Math.sin(4 * Math.PI * f * x)) * 0.16 * Math.min(1, x / 0.01) * Math.exp(-x / 0.45) * music(t + x, DURATION)
})
const kick = t => add(t, 0.3, 0, x => Math.sin(2 * Math.PI * (45 * x + (65 / 22) * (1 - Math.exp(-22 * x)))) * 0.22 * Math.exp(-x / 0.11) * music(t + x, DURATION))
const hat = t => {
  let low = 0
  add(t, 0.04, 0.25, x => { const n = noise(); low += (n - low) * 0.5; return (n - low) * 0.05 * Math.exp(-x / 0.012) * music(t + x, DURATION) })
}
for (let bar = 0; bar * BAR < DURATION; bar++) {
  const t0 = bar * BAR
  const chord = chords[bar % chords.length]
  chord.notes.forEach((m, i) => { piano(t0 + i * 0.012, m, 0.042); piano(t0 + BEAT * 2.5 + i * 0.012, m, 0.026) })
  bass(t0, chord.bass)
  bass(t0 + BEAT * 2, chord.bass)
  if (bar === 0) continue
  kick(t0)
  kick(t0 + BEAT * 2)
  for (let e = 0; e < 4; e++) hat(t0 + e * BEAT + BEAT / 2)
}

whoosh(0.05, 1.2, 0.5, 0, 200, 2600)
pop(toOutput(E.settingsOpen))
E.typing.forEach((s, i) => click(toOutput(s), 0.22, -0.2 + i * 0.1))
click(toOutput(E.closeClick))
whoosh(toOutput(E.settingsClose), 0.32, 0.35, 0.1, 2800, 600)
whoosh(toOutput(E.keysIn), 0.4, 0.25, 0, 500, 3000)
E.keys.forEach((s, i) => keyDown(toOutput(s), (i - 1) * 0.35))
E.keys.forEach((_, i) => keyUp(toOutput(E.keysUp + i * 0.03), (i - 1) * 0.35))
E.quits.forEach((s, i) => whoosh(toOutput(s), 0.55, 0.62 - i * 0.1, -0.45 + i * 0.3, 4200 - i * 500, 300))
ding(toOutput(E.prompt))
click(toOutput(E.deleteClick))
whoosh(toOutput(E.deleted), 0.45, 0.6, -0.3, 5000, 200)
chime(toOutput(E.kept))
pop(toOutput(E.settingsReopen), 0.25)

// Soft-limit and write 16-bit PCM.
const out = Buffer.alloc(44 + length * 4)
out.write('RIFF', 0); out.writeUInt32LE(36 + length * 4, 4); out.write('WAVE', 8)
out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22)
out.writeUInt32LE(RATE, 24); out.writeUInt32LE(RATE * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34)
out.write('data', 36); out.writeUInt32LE(length * 4, 40)
for (let i = 0; i < length; i++) {
  out.writeInt16LE(Math.round(Math.tanh(left[i] * 0.7) * 32000), 44 + i * 4)
  out.writeInt16LE(Math.round(Math.tanh(right[i] * 0.7) * 32000), 46 + i * 4)
}
const file = new URL('./.cache/sound.wav', import.meta.url)
writeFileSync(file, out)
console.log('wrote', file.pathname)
