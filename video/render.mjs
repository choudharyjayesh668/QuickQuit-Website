// Renders compose.js frame by frame in headless Chrome, then encodes public/media/demo.mp4 and its poster.
// Needs video/.cache/frames (extracted from the raw take; see design.md, Demo video), Google Chrome, ffmpeg and cwebp.
// Run: npm run video
import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { DURATION, events, FPS, toOutput } from './timeline.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const cache = join(root, 'video/.cache')
const out = join(cache, 'render')
const chromePath = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const port = 9339
const only = process.env.ONLY?.split(',').map(Number)

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
spawnSync(process.execPath, [join(root, 'video/sound.mjs')], { stdio: 'inherit' })

const server = await createServer({ root, server: { port: 5199, strictPort: true }, logLevel: 'error' })
await server.listen()
const profile = mkdtempSync(join(tmpdir(), 'qq-render-'))
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--mute-audio', '--window-size=1440,932', 'about:blank'], { stdio: 'ignore' })

try {
  let target
  for (let i = 0; i < 50 && !target; i++) {
    await new Promise(r => setTimeout(r, 200))
    target = await fetch(`http://127.0.0.1:${port}/json/new?http://localhost:5199/video/index.html`, { method: 'PUT' })
      .then(r => r.json()).catch(() => undefined)
  }
  if (!target) throw new Error('Chrome did not start')

  const socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
  let id = 0
  const pending = new Map()
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    pending.get(message.id)?.(message)
    pending.delete(message.id)
  }
  const send = (method, params) => new Promise(resolve => {
    pending.set(++id, resolve)
    socket.send(JSON.stringify({ id, method, params }))
  })
  const evaluate = async (expression) => {
    const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? 'evaluate failed')
    return result.result.value
  }

  for (let i = 0; i < 100 && !(await evaluate('window.ready === true')); i++) await new Promise(r => setTimeout(r, 200))
  if (!(await evaluate('window.ready === true'))) throw new Error('Compositor did not load')

  // ONLY=1.5,9 renders just those output seconds, for checking a shot without a full render.
  const times = only ?? Array.from({ length: Math.round(DURATION * FPS) }, (_, i) => i / FPS)
  for (const [i, t] of times.entries()) {
    const data = await evaluate(`renderAt(${t})`)
    writeFileSync(join(out, `${String(i + 1).padStart(4, '0')}.jpg`), Buffer.from(data.split(',')[1], 'base64'))
    if (i % 60 === 0) console.log(`frame ${i + 1}/${times.length}`)
  }
  socket.close()
} finally {
  const exited = new Promise(resolve => chrome.once('exit', resolve))
  chrome.kill()
  await exited
  await server.close()
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
}

if (only) process.exit(0)
const media = join(root, 'public/media')
const fadeOut = (DURATION - 0.55).toFixed(2)
const encode = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(out, '%04d.jpg'),
  '-i', join(cache, 'sound.wav'),
  '-vf', `scale=1440:932:flags=lanczos,fade=t=out:st=${fadeOut}:d=0.55:color=0x18191b,format=yuv420p`,
  '-af', `afade=t=out:st=${fadeOut}:d=0.55`,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '128k',
  '-movflags', '+faststart', '-shortest', join(media, 'demo.mp4')], { stdio: 'inherit' })
if (encode.status) process.exit(encode.status)

const posterAt = toOutput(events.keys[2] + 0.05).toFixed(2)
const posterPng = join(cache, 'poster.png')
spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', posterAt, '-i', join(media, 'demo.mp4'), '-frames:v', '1', posterPng], { stdio: 'inherit' })
const poster = spawnSync('cwebp', ['-quiet', '-q', '82', posterPng, '-o', join(media, 'demo-poster.webp')], { stdio: 'inherit' })
if (poster.status) process.exit(poster.status)
console.log('wrote public/media/demo.mp4 and demo-poster.webp')
