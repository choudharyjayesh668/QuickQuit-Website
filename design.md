Software · QuickQuit is a native app-quitting utility for Mac users. The main action is Install QuickQuit.

Deal · Taste Skill 2.5.1 selected a collage hero, graphite and safety orange, Reddit Sans and JetBrains Mono, nav-cards, an arrow CTA, paired surfaces and a dark wordmark footer. QuickQuit uses its supplied mark and direct navigation. The collage fits the native settings screenshot and uses its own stage lighting. The technical section uses the iris reveal, and word highlight follows the shortcut outcome.

## Observed reference

Measured on the live [Taste Skill site](https://www.tasteskill.dev/#top) in headless Brave at 1440, 768 and 390 px. The homepage opens on a brown-to-orange light field with pale lettering, then changes to a warm paper ground. The smaller fixed navigation capsule carries identity and links in a 720 × 50 px grid with a 16 px radius, 20 px column gap and 15 px labels. It gives way to mobile navigation on a narrow screen. A centered two-line title, compact terminal action and a large product frame establish the first act. Product detail follows in large alternating image/text panels. The subsequent example, installation, desktop app, questions and sponsorship sections change composition while maintaining shared edges. An orange scroll-linked typography sequence leads into a dark footer with an install command and link groups.

| Property | Measured desktop value | Responsive observation |
| --- | --- | --- |
| Paper and ink | `#f8f4ee`, `#1a0e08` | Same palette on tablet and mobile |
| Hero text and footer | `#fff6ef`, `#140a05` | Pale text retained on dark sections |
| Typeface | Google Sans Flex, body 16/24 at 400 | Hero from 84/85.68 to 46/47 at 768 and 39/40 at 390 |
| Tracking | Hero −3.528 px at 600, h2 −1.54 px at 600 | h2 falls from 44/47.52 to 30/32.4 |
| Widths | 1,200 px outer features, 880 px install and FAQ | Tablet 24 px gutters, mobile 16 px |
| Install code | Dark fill, 54 px height, 11 px radius | Command panel shrinks with its column |
| Tabs | 34 px high, 10 px radius, white selected fill | Subtle outline and 2 px offset shadow |
| Motion | Nav translate 360 ms, fill and shadow 300 ms, tab transitions 200 ms | Image-led blocks stack to preserve readable scale |

The visual rhythm comes from the change from lit hero to light editorial panels, real example media, compact utility controls, and a dark closer. Hover and selection are expressed through changes in fill, shadow and small translations. The code and product media retain distinct visual treatments. These are observations of the reference.

## QuickQuit design decisions

**Art direction.** A graphite hero, a rust-red action drawn from the app icon, a warm paper feature area, and the real white AppKit window set the site apart. A fine ruled stage and restrained graphite lighting frame the window. The stage uses the original compact screenshot at its native ratio. The product's bright macOS window and physical shortcut keys carry the visual weight.

**Typography.** Reddit Sans variable at 400–600. Hero clamp 42–78 px at roughly 1.02 leading and −0.055em tracking. Section display 34–62 px, body 16–19 px at 1.55 leading. JetBrains Mono for shell, Swift, hardware facts and key labels. Keep uppercase for actual keyboard key names.

**Palette.** Graphite `#18191b`, deeper ground `#101113`, panel `#222427`, pale graphite ink `#eff0f1`, muted `#b3b4b9`, orange `#ff4a1f` with near-black text. Warm paper `#f5f3ef`, paper ink `#1f2022`, muted paper text `#4c4a45`, dark orange `#a5351c` for links on paper. Hairlines `#383a40` and `#d9d5cc`.

**White theme.** The header switch selects white `#ffffff` and warm off-white `#f8f5f1` grounds, charcoal `#24211e` text and the existing orange accents. The graphite theme is the default, and the browser remembers the last choice. Layout, type, product media, and motion are shared. At narrow phone widths, the installation link remains in the menu and the hero CTA stays in place.

**Spacing and components.** A shared 1,200 px wrap, 48–80 px desktop gutters and 20–24 px phone gutters align the nav, sections and footer. Use a 12-column concept with a shared six-column split, 24 px gaps, and 76–102 px section padding. Radii 8, 12 and 20 px. Fixed opaque nav, rectangular arrow CTA, outline secondary, dark terminal, and thin ruled lists. The hero fills the first desktop screen. Media and technical notes each set their own pacing. Compact FAQ and project information keep the long page navigable.

**Voice.** Plain Mac vocabulary and specifics from the source. Lead with the shortcut and normal Quit, then show how to keep apps open. Put build and signing details next to installation. Use no invented proof, promotional adjective, or fabricated product interface.

| Section | Role and asset |
| --- | --- |
| Quit your Mac apps with one shortcut | Split hero with tactile Ctrl/Shift/Q, short npm command, macOS compatibility, total npm downloads, logo and compact screenshot |
| The shortcut in action | An 18-second demo cut from a real screen recording of QuickQuit, composed in Three.js with 3D shortcut keys and interface sound, directly below the hero |
| How the shortcut works | Four steps and the supplied workflow illustration, with live text covering unsaved work and system exclusions |
| Apps to keep open | Minimized Settings screenshot alongside Keep Open search, optional Finder window closing, launch at login and local settings |
| Install QuickQuit | Accessible npm/Bun/GitHub/ZIP tabs, commands, prerequisites, updates, uninstall instructions and signing permissions |
| Swift and macOS APIs | Swift excerpt from the original source, AppKit/Carbon, quit policy, LaunchAgent and package runtime |
| Open source on GitHub | MIT license, independently verified GitHub and npm releases, distinct owner and maintainers entries, and cached official statistics when reachable |
| Common questions | Expandable answers, support link and installation shortcut |
| Footer | npm command, source and package links, documentation, releases, license, support and contributing |

**Section transitions.** A thin rule separates the dark hero and demo, and the demo starts closer to that boundary. Workflow and Keep Open use the existing warm paper tones. Installation and the technical section share a dark sequence, with the iris opening from the installation surface. The project and FAQ switch back to paper before the dark footer. Main nav follows the page order from Demo through How it works, Keep Open and Installation, then links to GitHub.

**Motion and breakpoints.** The hero entrance and shortcut outcome highlight carry through. The demo card rotates upright as the visitor scrolls, while a warm orange glow traces the frame from top to bottom. It opens immediately during keyboard focus or when reduced motion is enabled, and the visitor controls playback. The technical section uses a scroll-driven iris reveal, with a static view during keyboard focus, on phones and when reduced motion is enabled. Workflow step numbers, Settings screenshot, installation indicator, repository mark and rules at the FAQ and footer animate once on entry. The install indicator slides on selection, and FAQ answers move slightly when opened. The nav collapses below 820 px. At tablet and phone, splits stack text first. Preserve screenshot and recording ratios with explicit intrinsic dimensions. Buttons and tabs remain 44 px or larger. Shell instructions wrap safely where possible and leave room for the copy control.

**Accessibility.** Semantic landmarks, a skip link, one h1 and sequential headings, 4.5:1 reading contrast, clear focus rings, meaningful product alts, keyboard-operable mobile navigation and tabs, status feedback for clipboard actions, and native FAQ and video controls. The demo's visible workflow is also described in live text. Support zoom, reduced motion, and keyboard-only use.

**Anti-slop and acceptance.** One accent, no stock art, authentic macOS views, no repetitive tile gallery or software recreation. Buttons must be explicit. Real content stays readable at 1440, 1280, 768 and 390 px with clean edges, visible product imagery, no horizontal page overflow and usable controls. Check browser screenshots, layout, media, keyboard navigation, links, console and the production build. A canonical/absolute share URL requires the eventual website domain.

## Source notes

Verified on December 4, 2026 against [repository commit 99dcab3](https://github.com/choudharyjayesh668/QuickQuit/tree/99dcab37019f96d79b80ba89b97cbbea81e1ba94), [GitHub release v1.3.0](https://github.com/choudharyjayesh668/QuickQuit/releases/tag/v1.3.0) and the [npm registry](https://registry.npmjs.org/quickquit/latest). GitHub and npm agree on 1.3.0. GitHub attaches no prebuilt release assets. Swift 6 and Apple Command Line Tools are required for each install. Source installs have no package CLI and verify via `pgrep -lf QuickQuit`. The app checks GitHub main only at the user's request. Optional Finder window closing uses macOS Automation permission.

## Refinement notes

The 1440 and 1280 px reviews led to a two-line headline and a larger native window. On mobile, the demo link moved below the window to leave both intact. The minimized Settings screenshot opens at its original web resolution. The Swift panel uses numbered lines with horizontal scrolling confined to the excerpt. The mobile menu exposes its links immediately after the toggle in keyboard order. Text motion stays readable as a named heading, and keyboard focus reveals the complete technical panel.

The compressed, 23-second H.264 demo preserves the source aspect ratio, strips recording metadata and uses a matching poster. Its surrounding desktop is blurred to obscure personal details. The original media remain in the project root. The hero requests npm downloads since the package's first published day, November 20, 2026 UTC, and links to its npm listing. The Open Source section keeps its weekly npm count and GitHub stars. Live statistics use the official APIs, a one-hour browser cache, a four-second deadline and no numeric fallback.

## Final verification

The production page was captured and inspected in Brave at 1440 × 900, 1280 × 800, 768 × 1024 and 390 × 844 with zero horizontal page overflow. Browser checks covered the skip link, mobile navigation and focus return, keyboard tabs, clipboard contents for all four installers, FAQ disclosures, cached statistics, and playback, pause and fullscreen for the real demo. The axe WCAG 2.1 A/AA scan reported zero violations in the tested mobile state. The production console was clean. The npm tarball matched the registry integrity and the reviewed launcher and installer sources.

Taste Skill reported `GATE: OPEN 12` after three rounds. The open checks concern full-screen section heights and neighboring headings around the compact project, FAQ, footer and mobile demo, the project introduction's column edge, and a heading-language heuristic. The installation terminal, GitHub project panel and text-led FAQ each have one documented waiver for their visual treatment. Full findings are in `.taste-skill/gate.json`. On the production preview the performance audit had zero failures, with warnings for image sizing, icon loading and desktop layout shift during the scroll audit. It measured 0.000 layout shift at initial load and found zero broken requests.

The npm package page returned a Cloudflare challenge during automated checking. The npm registry and integrity-checked tarball independently confirmed version 1.3.0. All GitHub destinations, including the source ZIP, responded successfully.

## Demo video

`public/media/demo.mp4` comes from a real 22-second screen recording made on December 5, 2026, without blur. Two Chrome windows (fresh profiles, on the QuickQuit GitHub repository and its releases page), two Finder windows, an unsaved TextEdit document and Calculator are open. QuickQuit Settings shows Calculator on the Keep Open list. A real Control + Shift + Q press quits Chrome, closes the Finder windows while Finder keeps running, and makes TextEdit ask about its document, which is deleted. Only Calculator stays open. `video/compose.js` places the recording on a 3D screen over the site's graphite and rust ground. It adds the camera framing, the tactile Control, Shift and Q keys at the moment of the press, and orange rings on the kept app. `video/sound.mjs` synthesizes a 96 BPM music bed (electric piano, bass, kick and hats) plus the clicks, key presses, quit whooshes, save alert and closing chime from the same `video/timeline.js` events. `npm run video` renders every frame in headless Chrome and encodes the H.264/AAC file and its WebP poster.

The raw take and its frames stay in the ignored `video/.cache` folder. To re-render, extract them with `ffmpeg -i video/.cache/take.mov -vf "fps=30,trim=start=0.9:end=17.3,setpts=PTS-STARTPTS,scale=2560:-2" -q:v 2 video/.cache/frames/%04d.jpg`. A new take needs its event times and window regions measured again in `timeline.js`.
