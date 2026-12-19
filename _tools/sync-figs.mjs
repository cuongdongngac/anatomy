import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SITE_DIR = path.join(ROOT, 'site')
const OUT_JSON = path.join(SITE_DIR, '.vitepress', 'data', 'figs.json')

function walkMd(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'public') continue
      walkMd(full, acc)
    } else if (entry.name.endsWith('.md')) {
      acc.push(full)
    }
  }
  return acc
}

function main() {
  const mdFiles = walkMd(SITE_DIR).filter((f) => /[\\/]ch\d{2}[\\/]/.test(f))
  const figs = {}
  let figCount = 0

  for (const file of mdFiles) {
    const rel = path.relative(SITE_DIR, file).replace(/\\/g, '/').replace(/\.md$/, '')
    const pageUrl = '/' + rel
    const content = fs.readFileSync(file, 'utf8')

    const re = /<figure\b([^>]*)>([\s\S]*?)<\/figure>/gi
    let m
    while ((m = re.exec(content)) !== null) {
      const attrs = m[1]
      const inner = m[2]
      const idMatch = attrs.match(/\bid="([^"]+)"/i)
      const dataFigsMatch = attrs.match(/\bdata-figs="([^"]+)"/i)
      const imgMatch = inner.match(/<img\b[^>]*\bsrc="([^"]+)"/i)
      const capMatch = inner.match(/<figcaption>([\s\S]*?)<\/figcaption>/i)

      if (!imgMatch) continue
      const src = imgMatch[1]
      const caption = capMatch ? capMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : ''
      const id = idMatch ? idMatch[1] : ''
      figCount++

      const entry = { id, src, caption, page: pageUrl }

      // Register by figure number(s)
      const keys = new Set()
      if (dataFigsMatch) {
        for (const k of dataFigsMatch[1].split(/[\s,;]+/).filter(Boolean)) keys.add(k)
      }
      if (id.startsWith('fig-')) {
        const numKey = id.replace(/^fig-/, '').replace(/-/g, '.')
        keys.add(numKey)
      }
      const capNum = caption.match(/^Hình\s+(\d+(?:\.\d+)?(?:[A-Za-z])?)/i)
      if (capNum) keys.add(capNum[1])

      for (const k of keys) {
        if (!figs[k]) figs[k] = entry
      }
    }
  }

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true })
  fs.writeFileSync(OUT_JSON, JSON.stringify(figs, null, 2) + '\n', 'utf8')
  console.log(`sync-figs: indexed ${Object.keys(figs).length} figure keys from ${figCount} <figure> blocks across ${mdFiles.length} files.`)
}

main()
