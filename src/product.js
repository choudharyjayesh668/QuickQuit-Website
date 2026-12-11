export const repository = 'https://github.com/choudharyjayesh668/QuickQuit'
export const packageUrl = 'https://www.npmjs.com/package/quickquit'
export const release = repository + '/releases/tag/v1.4.0'
export const downloadDmg = repository + '/releases/latest/download/QuickQuit.dmg'
export const documentation = repository + '/blob/main/README.md'
export const security = repository + '/blob/main/SECURITY.md'
export const license = repository + '/blob/main/LICENSE'
export const contributing = repository + '/blob/main/CONTRIBUTING.md'
export const support = repository + '/blob/main/SUPPORT.md'
export const sourceZip = repository + '/archive/refs/heads/main.zip'
export const sourceFile = repository + '/blob/99dcab37019f96d79b80ba89b97cbbea81e1ba94/Sources/main.swift#L14-L23'
export const npmInstall = 'npm install -g quickquit'
const sourceInstall = String.raw`./Install\ QuickQuit.command`
const sourceUninstall = String.raw`./Uninstall\ QuickQuit.command`

export const methods = [
  {
    id: 'npm',
    label: 'npm',
    prerequisite: 'Node.js 18 or newer with npm. A global install normally builds and starts the app. If npm skips scripts, run quickquit install as your regular user.',
    install: npmInstall,
    verify: 'quickquit status',
    update: 'npm install -g quickquit@latest',
    uninstall: 'quickquit uninstall\nnpm uninstall -g quickquit',
  },
  {
    id: 'dmg',
    label: 'DMG',
    download: downloadDmg,
    prerequisite: 'Download the disk image, open it and move QuickQuit to your Applications folder. macOS 13 or newer, Apple silicon or Intel. No Terminal, Node.js or Swift needed.',
    notes: [
      ['First launch', 'QuickQuit is ad-hoc signed and not notarized, so macOS blocks the first launch and says it cannot check QuickQuit for malicious software. That is not a damaged download: the app is signed, just not by Apple. On macOS 15 or newer, click Done on that alert (not Move to Bin), then open System Settings, go to Privacy & Security, scroll to Security and click Open Anyway, and click Open when the warning reappears. On macOS 13 and 14, Control-click QuickQuit, choose Open, then click Open again. macOS remembers the exception, so later launches are a normal double-click.'],
      ['Remove', 'Quit QuickQuit, then drag it from your Applications folder to the Trash.'],
    ],
  },
  {
    id: 'bun',
    label: 'Bun',
    prerequisite: 'Bun 1.4.5 or newer. Bun installs the command from the npm registry. The separate install command builds and starts QuickQuit.',
    install: 'bun add -g quickquit --ignore-scripts\nquickquit install',
    verify: 'quickquit status',
    update: 'bun add -g quickquit@latest --ignore-scripts\nquickquit install',
    uninstall: 'quickquit uninstall\nbun remove -g quickquit',
  },
  {
    id: 'git',
    label: 'GitHub',
    prerequisite: 'Git and Terminal. Clone the project and run the installer from inside the checkout. Run the update and uninstall commands from that same folder.',
    install: 'git clone ' + repository + '.git\ncd QuickQuit\n' + sourceInstall,
    verify: 'pgrep -lf QuickQuit',
    update: 'git pull\n' + sourceInstall,
    uninstall: sourceUninstall,
  },
  {
    id: 'zip',
    label: 'Source ZIP',
    prerequisite: 'Unzip the official source archive. Double-click Install QuickQuit.command or run the command below from the extracted folder. Download a fresh ZIP before updating.',
    install: sourceInstall,
    verify: 'pgrep -lf QuickQuit',
    update: sourceInstall,
    uninstall: sourceUninstall,
  },
]

export const faq = [
  ['Does QuickQuit force-quit apps?', 'QuickQuit sends each eligible app the same kind of request as choosing Quit in macOS. Apps can refuse or cancel the request.'],
  ['What happens to unsaved work?', 'Each app handles unsaved changes as it normally would. If it shows a save dialog, you can save, discard, or cancel.'],
  ['Can I exclude specific apps?', 'Yes. Open QuickQuit settings from the Dock, search for an installed app and check it. Your choices take effect the next time you press the shortcut.'],
  ['Does it work on Intel Macs?', 'Yes. QuickQuit supports Apple silicon and Intel Macs running macOS 13 Ventura or newer. Installation requires Apple Command Line Tools with Swift 6.'],
  ['Does it require Accessibility permission?', 'The global shortcut needs neither Accessibility nor Input Monitoring. The optional Finder window setting asks for Automation permission when it first tries to close a Finder window.'],
  ['Why does Finder remain open?', 'QuickQuit excludes Finder, the Dock, SystemUIServer and loginwindow. The optional Finder setting closes only its windows. Menu bar and background apps stay open unless you turn on Also quit background apps, which is off by default and respects Keep Open.'],
  ['Does it start automatically at login?', 'Yes. The installer loads a per-user LaunchAgent that starts QuickQuit at login and relaunches it after it exits. macOS may show a Background Items Added notification.'],
  ['How do I uninstall it?', 'Run quickquit uninstall before removing the npm or Bun package. For a source install, run Uninstall QuickQuit.command. The uninstaller removes the app, LaunchAgent and saved preferences.'],
  ['Why might macOS warn about developer verification?', 'QuickQuit uses an ad-hoc signature. It has no Developer ID signature or notarization. macOS may warn the first time you open the downloaded DMG, the ZIP installer or the built app.'],
  ['Does QuickQuit collect data?', 'QuickQuit has no analytics. Settings stay in local preferences. Check for Updates contacts GitHub only when you click it, and downloading the offered update takes a separate confirmation.'],
]

export const swiftLines = [
  'guard shouldAskToQuit(activationPolicy: app.activationPolicy,',
  '                      processIdentifier: app.processIdentifier,',
  '                      bundleIdentifier: app.bundleIdentifier,',
  '                      ownProcessIdentifier: me.processIdentifier,',
  '                      ownBundleIdentifier: me.bundleIdentifier,',
  '                      keptOpenBundleIDs: kept)',
  'else { continue }',
  '// Graceful quit: same as choosing "Quit" in the app. Apps with',
  '// unsaved work show their usual save prompt. Never force-quit.',
  'app.terminate()',
]
