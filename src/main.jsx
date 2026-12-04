import '@fontsource-variable/reddit-sans'
import '@fontsource/jetbrains-mono/latin-400.css'
import './styles.css'
import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  AppWindow, ArrowDown, ArrowUpRight, CodeXml, Download,
  Laptop, ListFilter, LockKeyhole, Plus, Power, Star,
} from 'lucide-react'
import { Brand, Command, ExternalLink, Header, Installation, InstallLink, media, Shortcut } from './components'
import {
  contributing, documentation, faq, license, npmInstall, packageUrl, release, repository,
  security, sourceFile, support, swiftLines,
} from './product'

const GitHubIcon = ({ size = 17 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.64 1.22 3.29.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.11-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.21.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
</svg>

function Hero() {
  return <section className="hero hero--collage" data-enter aria-labelledby="hero-title">
    <div className="wrap">
      <div className="hero-text hero-grid">
        <HeroDownloads />
        <div className="hero-copy">
          <p className="platform-label"><span aria-hidden="true" /> Native macOS utility</p>
          <h1 id="hero-title" data-enter-whole>Quit your Mac apps<br className="desktop-break" /> with one shortcut<span className="title-period">.</span></h1>
          <p className="hero-lead">QuickQuit asks your open Dock apps to quit. Apps can still show their usual save dialogs, and the apps you choose stay open.</p>
          <Shortcut />
          <div className="button-row">
            <InstallLink />
            <a className="btn btn--secondary" href={repository}><GitHubIcon /> View source <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <Command value={npmInstall} compact label="npm install command" />
          <p className="compatibility"><Laptop size={16} aria-hidden="true" /> macOS 13+ · Apple silicon &amp; Intel</p>
        </div>
        <div className="hero-stage app-frame" data-visual data-enter-media>
          <img className="hero-window" src={media('compact.webp')} alt="QuickQuit’s compact Settings window with a searchable list of apps and the Finder window option" width="972" height="1276" fetchPriority="high" data-source="QuickQuit" data-subject="QuickQuit Settings" />
          <a className="stage-link" href="#demo">Watch the demo <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
}

const features = [
  [ListFilter, 'Keep Open search', 'Check any installed app in Settings or toggle a running app from the Dock menu. Changes apply on the next press.'],
  [AppWindow, 'Finder window option', 'Close Finder’s windows with the shortcut and leave Finder running. The setting is off by default.'],
  [Power, 'Launch at login', 'A per-user LaunchAgent starts QuickQuit when you sign in and relaunches it after it exits.'],
  [LockKeyhole, 'Local settings', 'QuickQuit stores preferences on your Mac, collects no analytics and checks for updates when you ask.'],
]

function Features() {
  return <section className="section paper" id="features" aria-labelledby="features-title">
    <div className="wrap">
      <div className="section-head split">
        <h2 id="features-title">Apps to keep open.</h2>
        <p>Leave the apps you’re still using running. QuickQuit’s native Settings window makes the list easy to change.</p>
      </div>
      <div className="feature-grid">
        <a className="screenshot-stage app-frame" data-visual data-motion-on-view href={media('compact.webp')} aria-label="View the minimized QuickQuit Settings screenshot">
          <img src={media('compact.webp')} alt="Minimized QuickQuit Settings showing the app search field, Keep Open checkboxes and Finder window preference" width="972" height="1276" loading="lazy" decoding="async" data-source="QuickQuit" data-subject="QuickQuit compact Settings" />
        </a>
        <ul className="feature-list">
          {features.map(([Icon, title, description]) => <li key={title}>
            <Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div>
          </li>)}
        </ul>
      </div>
    </div>
  </section>
}

function Demo() {
  const stage = useRef(null)

  useEffect(() => {
    const element = stage.current
    let frame = 0
    let previous = -1

    function update() {
      frame = 0
      const top = element.getBoundingClientRect().top
      const height = window.innerHeight
      const progress = Math.min(1, Math.max(0, (0.95 * height - top) / (0.7 * height)))
      if (progress === previous) return
      previous = progress
      element.style.setProperty('--demo-turn', progress === 1 ? 'none' : `perspective(1200px) rotateX(${58 * (1 - progress)}deg)`)
      element.style.setProperty('--demo-unlit', `${100 * (1 - progress)}%`)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return <section className="section demo" id="demo" aria-labelledby="demo-title">
    <div className="wrap">
      <div className="section-head split">
        <h2 id="demo-title">The shortcut in action.</h2>
        <p>See the Keep Open list in Settings, then watch the other app windows close after one press.</p>
      </div>
      <div className="demo-stage" ref={stage}>
        <div className="video-frame" data-visual>
          <video controls playsInline preload="none" poster={media('demo-poster.webp')} width="1440" height="932"
            aria-label="Silent QuickQuit screen recording" aria-describedby="demo-description">
            <source src={media('demo.mp4')} type="video/mp4" />
            <a href={media('demo.mp4')}>Open the QuickQuit demo</a>
          </video>
        </div>
      </div>
      <p className="sr-only" id="demo-description">The recording shows several apps open on a macOS desktop. In QuickQuit Settings, one app is on the Keep Open list. After the keyboard shortcut, the other windows disappear and the chosen app remains. QuickQuit Settings opens again at the end.</p>
    </div>
  </section>
}

const steps = [
  ['Install QuickQuit', 'The installer builds the Swift app and starts it in your desktop session.'],
  ['Press Control + Shift + Q', 'The shortcut works globally while QuickQuit is running.'],
  ['Dock apps receive a quit request', 'Each app handles Quit normally. Apps with unsaved work can ask you to save, discard, or cancel.'],
  ['Keep Open apps stay running', 'Finder, the Dock, essential system apps and menu bar utilities are outside the quit list.'],
]

function Workflow() {
  return <section className="section paper workflow" id="workflow" aria-labelledby="workflow-title">
    <div className="wrap">
      <div className="section-head">
        <h2 id="workflow-title">How the shortcut works.</h2>
      </div>
      <div className="workflow-grid">
        <ol className="steps" data-motion-on-view>
          {steps.map(([title, body], index) => <li key={title}>
            <span aria-hidden="true" className="step-num">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{body}</p></div>
          </li>)}
        </ol>
        <div className="workflow-visual">
          <h3 data-moment="word-highlight" className="mo-wh__text">Unsaved work keeps its <strong>usual save prompts</strong> when an app needs a decision.</h3>
          <div className="workflow-art"><img src={media('workflow.webp')} alt="" width="1644" height="586" loading="lazy" decoding="async" data-source="QuickQuit" data-subject="QuickQuit shortcut outcomes" /></div>
        </div>
      </div>
    </div>
  </section>
}

function SwiftCode() {
  return <div className="source-code" data-visual>
    <div className="code-top"><span><CodeXml size={17} aria-hidden="true" /> Sources/main.swift</span>
      <ExternalLink href={sourceFile}>View file</ExternalLink></div>
    <pre tabIndex="0" aria-label="Swift source excerpt"><code>
      {swiftLines.map((line, index) => {
        const parts = line.startsWith('//') ? [line] : line.split(/(\b(?:guard|else|continue)\b|shouldAskToQuit|terminate)/)
        return <span className="source-line" key={index}>
          <span className="line-number" aria-hidden="true">{index + 14}</span>
          {parts.map((part, position) => <span className={line.startsWith('//') ? 'code-comment' : position % 2 === 1 ? 'code-em' : undefined} key={position}>{part}</span>)}
        </span>
      })}
    </code></pre>
  </div>
}

function Internals() {
  return <section className="section internals" data-moment="iris-opens" data-moment-opts='{"from":"surface"}' aria-labelledby="internals-title">
    <div className="wrap">
      <div className="section-head split">
        <div><p className="eyebrow">Under the hood</p><h2 id="internals-title">Swift and macOS APIs.</h2></div>
        <p>QuickQuit uses AppKit to find running apps and send <code>terminate()</code> to the ones its quit policy allows.</p>
      </div>
      <div className="internals-grid">
        <SwiftCode />
        <dl className="technical-list">
          <div><dt>Carbon hotkey</dt><dd><code>RegisterEventHotKey</code> binds Control + Shift to the physical ANSI Q key.</dd></div>
          <div><dt>Quit policy</dt><dd>Only regular apps qualify. QuickQuit skips itself, system exclusions and the Keep Open bundle IDs.</dd></div>
          <div><dt>LaunchAgent</dt><dd>The installer sets <code>RunAtLoad</code> and <code>KeepAlive</code> for the current user.</dd></div>
          <div><dt>Package runtime</dt><dd>The CLI prefers compatible Bun and falls back to Node.js. The app itself runs in Swift.</dd></div>
        </dl>
      </div>
    </div>
  </section>
}

const statSources = [
  {
    field: 'stargazers_count', label: 'GitHub stars', Icon: Star,
    url: 'https://api.github.com/repos/choudharyjayesh668/QuickQuit',
  },
  {
    field: 'downloads', label: 'npm downloads last week', Icon: Download,
    url: 'https://api.npmjs.org/downloads/point/last-week/quickquit',
  },
]

async function fetchStat(source, signal) {
  const key = 'quickquit-stat-' + (source.cacheKey ?? source.field)
  try {
    const cached = JSON.parse(localStorage.getItem(key))
    if (Number.isInteger(cached?.value) && cached.value >= 0 && cached.until > Date.now()) return cached.value
  } catch {
    // Storage may be unavailable in private browsing.
  }
  const response = await fetch(source.url, { signal })
  if (!response.ok) return
  const payload = await response.json()
  if (source.start && payload.start !== source.start) return
  const value = payload[source.field]
  if (!Number.isInteger(value) || value < 0) return
  try {
    localStorage.setItem(key, JSON.stringify({ value, until: Date.now() + 60 * 60 * 1000 }))
  } catch {
    // A successful response can still be displayed.
  }
  return value
}

const firstNpmPublishDay = '2026-11-20'

function HeroDownloads() {
  const [total, setTotal] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 4000)
    const endDay = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
    const firstYear = Number(firstNpmPublishDay.slice(0, 4))
    const endYear = Number(endDay.slice(0, 4))
    const requests = []

    // npm limits the size of a single download query, so request one calendar year at a time.
    for (let year = firstYear; year <= endYear; year++) {
      const start = year === firstYear ? firstNpmPublishDay : year + '-01-01'
      const end = year === endYear ? endDay : year + '-12-31'
      if (start > end) continue
      requests.push(fetchStat({
        field: 'downloads',
        cacheKey: 'npm-total-' + year,
        start,
        url: 'https://api.npmjs.org/downloads/point/' + start + ':' + end + '/quickquit',
      }, controller.signal))
    }

    Promise.all(requests).then(counts => {
      if (!controller.signal.aborted && counts.length && counts.every(count => count !== undefined)) {
        setTotal(counts.reduce((sum, count) => sum + count, 0))
      }
    }).catch(() => {}).finally(() => window.clearTimeout(timeout))

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  if (total === null) return null

  return <a className="hero-downloads" href={packageUrl}>
    <Download size={15} aria-hidden="true" /> <span><strong>{total.toLocaleString('en')}</strong> total npm downloads</span>
  </a>
}

function ProjectStats() {
  const [values, setValues] = useState({})
  const stats = useRef(null)
  useEffect(() => {
    const controller = new AbortController()
    let timeout
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timeout = window.setTimeout(() => controller.abort(), 4000)
      for (const source of statSources) {
        fetchStat(source, controller.signal).then(value => {
          if (value !== undefined && !controller.signal.aborted) {
            setValues(current => ({ ...current, [source.field]: value }))
          }
        }).catch(() => {})
      }
    }, { rootMargin: '320px' })
    observer.observe(stats.current.parentElement)
    return () => {
      observer.disconnect()
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return <div className="project-stats" ref={stats}>
    {statSources.map(({ field, label, Icon }) => values[field] !== undefined &&
      <span key={field}><Icon size={16} aria-hidden="true" /> {values[field].toLocaleString('en')} {label}</span>)}
  </div>
}

const maintainers = [
  { name: 'Md Afanul Haque', url: 'https://github.com/md786-dotcom' },
]

function Project() {
  return <section className="section paper project" id="open-source" aria-labelledby="project-title">
    <div className="wrap">
      <div className="section-head split">
        <h2 id="project-title">Open source on GitHub.</h2>
        <p>Read the implementation, report a bug, or help with the next release. QuickQuit is released under the MIT license.</p>
      </div>
      <div className="project-grid">
        <div className="project-repository" data-visual data-motion-on-view>
          <GitHubIcon size={32} />
          <h3>QuickQuit</h3>
          <div className="project-links"><ExternalLink href={repository}>View repository</ExternalLink><ExternalLink href={contributing}>Contribute</ExternalLink></div>
          <ProjectStats />
        </div>
        <dl className="project-details">
          <div><dt>Latest GitHub release</dt><dd><ExternalLink href={release}>v1.3.0</ExternalLink></dd></div>
          <div><dt>npm package</dt><dd><ExternalLink href={packageUrl}>quickquit 1.3.0</ExternalLink></dd></div>
          <div><dt>License</dt><dd><ExternalLink href={license}>MIT</ExternalLink></dd></div>
          <div id="project-team"><dt>Owner</dt><dd><ExternalLink href="https://github.com/choudharyjayesh668">Jayesh Choudhary</ExternalLink></dd></div>
          <div>
            <dt>Maintainers</dt>
            <dd><ul className="maintainer-list" role="list">
              {maintainers.map(({ name, url }) => <li key={url}><ExternalLink href={url}>{name}</ExternalLink></li>)}
            </ul></dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
}

function Questions() {
  return <section className="section paper questions" id="faq" aria-labelledby="faq-title">
    <div className="wrap faq-grid">
      <div className="section-head"><h2 id="faq-title">Common questions.</h2>
        <p>For installation issues and bug reports, see the project’s support guide.</p>
        <div className="faq-actions"><InstallLink /><ExternalLink href={support}>Get support</ExternalLink></div>
      </div>
      <div className="faq-list" data-motion-on-view>
        {faq.map(([question, answer]) => <details key={question}>
          <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
          <p>{answer}{question.startsWith('Why might') && <> <a href={repository + '#option-2-download-and-double-click'}>Read the ZIP installation notes.</a></>}</p>
        </details>)}
      </div>
    </div>
  </section>
}

const footerLinks = [
  ['Documentation', documentation], ['Releases', repository + '/releases'], ['License', license],
  ['Support', support], ['Contribute', contributing], ['Security', security], ['Project team', '#project-team'],
]

function Footer() {
  return <footer className="closing">
    <div className="wrap">
      <div className="close-grid">
        <h2>One shortcut.<br /> A cleaner workspace.</h2>
        <div className="close-actions"><Command value={npmInstall} compact label="npm install command" />
          <div className="button-row"><ExternalLink href={repository}>GitHub</ExternalLink><ExternalLink href={packageUrl}>npm</ExternalLink></div>
        </div>
      </div>
      <div className="footer-nav" data-motion-on-view><Brand lazy /><nav aria-label="Project links">{footerLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav></div>
    </div>
  </footer>
}

function App() {
  useEffect(() => {
    for (const module of ['motion.js', 'moments/moments.js']) {
      const src = import.meta.env.BASE_URL + 'taste/' + module
      if (document.querySelector(`script[src="${src}"]`)) continue
      const script = document.createElement('script')
      script.type = 'module'
      script.src = src
      document.head.append(script)
    }

    if (typeof IntersectionObserver === 'undefined') return
    const visibleFraction = 0.3
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < visibleFraction) continue
        entry.target.classList.add('motion-in-view')
        observer.unobserve(entry.target)
      }
    }, { threshold: visibleFraction })

    document.querySelectorAll('[data-motion-on-view]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <>
    <Header />
    <main id="main-content" tabIndex="-1">
      <div id="top" aria-hidden="true" />
      <Hero />
      <Demo />
      <Workflow />
      <Features />
      <Installation />
      <Internals />
      <Project />
      <Questions />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
