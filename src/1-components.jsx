import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Check, Copy, Menu, Moon, Sun, X,
} from 'lucide-react'
import { methods, repository, sourceZip } from './product'

export const media = name => import.meta.env.BASE_URL + 'media/' + name

export function Brand({ lazy = false }) {
  return <a href="#top" className="brand"><img src={media('icon-112.webp')} width="36" height="36" alt="" loading={lazy ? "lazy" : undefined} />QuickQuit</a>
}

export function InstallLink() {
  return <a className="btn btn--primary" href="#installation">Install QuickQuit <ArrowDown size={17} aria-hidden="true" /></a>
}

export function ExternalLink({ href, children, className = '' }) {
  return <a className={'external ' + className} href={href}>{children} <ArrowUpRight size={16} aria-hidden="true" /></a>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [lightTheme, setLightTheme] = useState(false)
  const toggle = useRef(null)
  // Read after hydration so the prerendered markup (dark) matches on first render.
  useEffect(() => setLightTheme(document.documentElement.dataset.theme === 'light'), [])

  function toggleTheme() {
    const next = lightTheme ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#ffffff' : '#18191b'
    setLightTheme(next === 'light')
    try {
      localStorage.setItem('quickquit-theme', next)
    } catch {}
  }

  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 821px)')
    const closeOnResize = event => { if (event.matches) setOpen(false) }
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', closeOnResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', closeOnResize)
    }
  }, [open])

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Brand />
        <button className="nav-toggle nav__toggle" ref={toggle} type="button" aria-expanded={open} aria-controls="site-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav className={open ? 'nav-links nav__links is-open' : 'nav-links nav__links'} id="site-navigation" aria-label="Main navigation" onClick={() => setOpen(false)}>
          <a href="#demo">Demo</a>
          <a href="#workflow">How it works</a>
          <a href="#features">Keep Open</a>
          <a href="#installation">Installation</a>
          <ExternalLink href={repository}>GitHub</ExternalLink>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme}
            aria-label={lightTheme ? 'Switch to dark theme' : 'Switch to white theme'}
            title={lightTheme ? 'Switch to dark theme' : 'Switch to white theme'}>
            {lightTheme ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
          </button>
          <InstallLink />
        </div>
      </div>
    </header>
  )
}

export function Shortcut() {
  return <div className="shortcut" role="img" aria-label="Control plus Shift plus Q">
    <kbd aria-hidden="true"><span>⌃</span><small>control</small></kbd>
    <span className="key-plus" aria-hidden="true">+</span>
    <kbd aria-hidden="true"><span>⇧</span><small>shift</small></kbd>
    <span className="key-plus" aria-hidden="true">+</span>
    <kbd className="key-q" aria-hidden="true"><span>Q</span></kbd>
  </div>
}

export function Command({ value, label = 'Install command', compact = false }) {
  const [status, setStatus] = useState('')
  const lines = value.split('\n')
  const timer = useRef(null)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(value)
      setStatus('Copied')
    } catch {
      setStatus('Select text to copy')
    }
    timer.current = window.setTimeout(() => setStatus(''), 2800)
  }

  return (
    <div className={'command' + (compact ? ' command--compact' : '')}>
      <pre aria-label={label}><code>{lines.map((line, index) => (
        <span className="command-line" key={index}><span className="prompt" aria-hidden="true">$ </span>{line}{index < lines.length - 1 ? '\n' : ''}</span>
      ))}</code></pre>
      <button type="button" className="copy-button" onClick={copy} aria-label={'Copy ' + label.toLowerCase()} title={status || 'Copy command'}>
        {status === 'Copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
      </button>
      <span className={status ? 'copy-status is-visible' : 'copy-status'} role="status">{status}</span>
    </div>
  )
}

const commandLabels = [
  ['verify', 'Verify'],
  ['update', 'Update'],
  ['uninstall', 'Uninstall'],
]

export function Installation() {
  const [active, setActive] = useState(0)
  const isDmg = methods[active].id === 'dmg'
  const tabs = useRef([])

  function onTabKey(event, index) {
    const last = methods.length - 1
    const destinations = {
      ArrowRight: (index + 1) % methods.length,
      ArrowLeft: (index + last) % methods.length,
      Home: 0,
      End: last,
    }
    const destination = destinations[event.key]
    if (destination === undefined) return
    event.preventDefault()
    setActive(destination)
    tabs.current[destination].focus()
  }

  return <section className="section installation" id="installation" aria-labelledby="installation-title">
    <div className="wrap">
      <div className="section-head split">
        <h2 id="installation-title">Install QuickQuit</h2>
        <p>The DMG installs a prebuilt app. The other methods build the Swift app on your Mac, and need macOS 13 or later, a desktop login and Apple Command Line Tools with Swift 6.</p>
      </div>
      <div className="install-console" data-visual data-ui>
        <div className="install-tabs" aria-label="Installation methods" role="tablist" data-motion-on-view
          style={{ '--active-method': active, '--method-count': methods.length }}>
          {methods.map((method, index) => <button
            id={'tab-' + method.id} key={method.id} role="tab" type="button" aria-selected={active === index}
            aria-controls={'panel-' + method.id} tabIndex={active === index ? 0 : -1} ref={element => { tabs.current[index] = element }}
            onClick={() => setActive(index)} onKeyDown={event => onTabKey(event, index)}>{method.label}</button>)}
        </div>
        {methods.map((method, index) => <div className="install-panel" id={'panel-' + method.id}
          key={method.id} role="tabpanel" tabIndex={0} aria-labelledby={'tab-' + method.id} hidden={active !== index}>
          <div className="install-main">
            <div><h3>{method.download ? 'Download the DMG' : 'Install with ' + method.label}</h3><p>{method.prerequisite}</p></div>
            {method.download && <ExternalLink href={method.download}>Download QuickQuit.dmg</ExternalLink>}
            {method.id === 'zip' && <ExternalLink href={sourceZip}>Download source ZIP</ExternalLink>}
            {method.install && <Command value={method.install} />}
          </div>
          <div className="install-maintenance">
            {method.notes
              ? method.notes.map(([label, text]) => <div key={label}><h3>{label}</h3><p>{text}</p></div>)
              : commandLabels.map(([id, label]) => <div key={id}>
                <h3>{label}</h3><Command value={method[id]} label={label + ' command'} />
              </div>)}
          </div>
        </div>)}
      </div>
      <div className="install-notes">
        {!isDmg && <p><strong>Build tools</strong> Check with <code>swift --version</code>. To get the tools, run <code>xcode-select --install</code>. Full Xcode is optional.</p>}
        <p><strong>Signing and permissions</strong> QuickQuit is ad-hoc signed, not Developer ID signed or notarized. The DMG holds a prebuilt app; the other methods build it from source. Only the optional Finder window feature asks for Automation permission.</p>
        {isDmg
          ? <p><strong>Updates</strong> Download the newer disk image and replace the app in your Applications folder.</p>
          : <p><strong>Updates and removal</strong> Run <code>quickquit install</code> if npm skips setup after an update. Uninstalling the app also removes its LaunchAgent and preferences.</p>}
      </div>
    </div>
  </section>
}
