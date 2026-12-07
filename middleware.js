// Vercel Routing Middleware: runs before static files, so it can answer agents that ask for Markdown.
export const config = { matcher: '/((?!assets/|media/|taste/).*)' }

const markdown = { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' }

export default async function middleware(request) {
  if (!request.headers.get('accept')?.includes('text/markdown')) return
  const url = new URL(request.url)

  // These subrequests use the default Accept header, so they skip this branch.
  if (url.pathname === '/') {
    const page = await fetch(new URL('/llms.txt', url))
    return new Response(page.body, { headers: markdown })
  }
  const page = await fetch(url, { method: 'HEAD' })
  if (page.status !== 404) return
  return new Response(
    `# Page not found\n\nThere is no page at \`${url.pathname}\` on the QuickQuit website.\n\n- [QuickQuit overview for agents](${url.origin}/llms.txt)\n- [Sitemap](${url.origin}/sitemap.xml)\n- [Documentation](https://github.com/choudharyjayesh668/QuickQuit/blob/main/README.md)\n`,
    { status: 404, headers: markdown },
  )
}
