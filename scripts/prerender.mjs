// Renders the React app into dist/index.html so crawlers that run no JavaScript get the full page.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const { render } = await import('../dist-ssr/server.js')
const file = 'dist/index.html'
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> placeholder')
const markup = render()
if (!markup.includes('Common questions')) throw new Error('prerendered markup is missing page content')
// React emits image preload links ahead of the app; they belong in <head>, where the browser finds them first.
const preloads = markup.match(/^(?:<link [^>]*\/>)*/)[0]
writeFileSync(file, html.replace('</head>', preloads + '\n  </head>').replace('<!--app-->', markup.slice(preloads.length)))
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${markup.length} characters into ${file}`)
