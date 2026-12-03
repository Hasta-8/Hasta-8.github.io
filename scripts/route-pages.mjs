// After `vite build`: give every app route its own index.html in dist/, so GitHub
// Pages answers /projects/shelfscan (and the rest) with 200 instead of the 404
// fallback. 404.html stays as the fallback for unknown paths.
//
// Each copy gets its own title, description, og:url and canonical. Before
// 2026-12-03 every copy kept the homepage's, so link previews (LinkedIn) took
// /projects for the homepage and replaced the link with "/".
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const SITE = 'Debadri Chatterjee'
const ORIGIN = 'https://hasta-8.github.io'

// Same titles as src/components/layout/ScrollToTop.tsx (the browser tab).
const pages = {
  projects: {
    title: `Projects · ${SITE}`,
    description:
      'Computer vision and retrieval projects with measured results, live demos and public code: ShelfScan, Production RAG, Image Similarity Search and more.',
  },
  experience: {
    title: `Experience · ${SITE}`,
    description: 'Work at MiMD Lab, IIT Delhi (computer vision for robotic microscopy and cervical cytology) and Aimil Ltd.',
  },
  skills: {
    title: `Skills · ${SITE}`,
    description: 'Computer vision, object detection, retrieval and LLM systems, evaluation, serving and engineering.',
  },
  about: { title: `About · ${SITE}`, description: 'About Debadri Chatterjee, Applied AI/ML Engineer.' },
  contact: { title: `Contact · ${SITE}`, description: 'Contact Debadri Chatterjee and download the resume.' },
}

const source = readFileSync('src/data/projects.ts', 'utf8')
const entry = /slug: '([^']+)',\s*title: '((?:[^'\\]|\\.)*)',\s*summary:\s*'((?:[^'\\]|\\.)*)'/g
for (const [, slug, title, summary] of source.matchAll(entry)) {
  const unescape = (text) => text.replace(/\\(.)/g, '$1')
  pages[`projects/${slug}`] = { title: `${unescape(title)} · ${SITE}`, description: unescape(summary) }
}
const slugCount = [...source.matchAll(/slug: '([^']+)'/g)].length
if (Object.keys(pages).length - 5 !== slugCount) {
  throw new Error(`route pages: read ${Object.keys(pages).length - 5} of ${slugCount} projects`)
}

const attr = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const home = readFileSync('dist/index.html', 'utf8')

function pageHtml(route, { title, description }) {
  const url = `${ORIGIN}/${route}/` // the address GitHub Pages serves (it redirects /projects to /projects/)
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${attr(title)}</title>`],
    [/(<meta property="og:title" content=")[^"]*(")/, `$1${attr(title)}$2`],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${attr(description)}$2`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${attr(description)}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`],
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`],
  ]
  let html = home
  for (const [pattern, replacement] of swaps) {
    if (!pattern.test(html)) throw new Error(`route pages: ${pattern} not found in dist/index.html`)
    html = html.replace(pattern, replacement)
  }
  return html
}

for (const [route, meta] of Object.entries(pages)) {
  mkdirSync(`dist/${route}`, { recursive: true })
  writeFileSync(`dist/${route}/index.html`, pageHtml(route, meta))
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`route pages: ${Object.keys(pages).length} + 404.html`)
