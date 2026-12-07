// Genera HTML estático para las páginas legales después de `vite build`.
//
// La landing es una SPA: sin esto, /privacidad devuelve un HTML vacío y el
// texto solo aparece al ejecutar JavaScript, así que la verificación de marca
// de Google (y los buscadores) no ven el contenido. Por cada página se escribe
// dist/<ruta>/index.html con el texto ya en el HTML; Vercel sirve esos
// archivos antes de aplicar el rewrite a /index.html. React reemplaza el
// contenido estático al cargar, así que en el navegador se ve igual que antes.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CONTACT_EMAIL, privacyPolicy, termsOfService } from '../src/content/legal.js'

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const START = '<!--static-content-->'
const END = '<!--/static-content-->'

const PAGES = [
  { content: privacyPolicy, paths: ['/privacidad', '/politica-de-privacidad'] },
  { content: termsOfService, paths: ['/condiciones'] },
]

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderPage({ title, updatedAt, intro, sections }) {
  const body = sections
    .map(s => `<h2 style="font-size:1.1rem;margin:32px 0 8px">${escapeHtml(s.title)}</h2>\n<p>${escapeHtml(s.body)}</p>`)
    .join('\n')
  return `
      <main style="max-width:760px;margin:0 auto;padding:48px 24px;font-family:Poppins,Helvetica,Arial,sans-serif;color:#142B21;line-height:1.7">
        <p><a href="/">Granito</a></p>
        <h1>${escapeHtml(title)}</h1>
        <p><small>Última actualización: ${escapeHtml(updatedAt)}</small></p>
        <p>${escapeHtml(intro)}</p>
        ${body}
        <nav style="margin-top:40px">
          <a href="/privacidad">Política de Privacidad</a> ·
          <a href="/condiciones">Condiciones del Servicio</a> ·
          <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
        </nav>
      </main>
    `
}

const template = await readFile(join(DIST, 'index.html'), 'utf8')
const start = template.indexOf(START)
const end = template.indexOf(END)
if (start === -1 || end === -1) {
  throw new Error('prerender-legal: no se encontraron los marcadores static-content en dist/index.html')
}

for (const { content, paths } of PAGES) {
  const html = (template.slice(0, start + START.length) + renderPage(content) + template.slice(end))
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(content.title)} | Granito</title>`)
  for (const path of paths) {
    const file = join(DIST, path, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
    console.log(`prerender-legal: ${path} -> ${file}`)
  }
}
