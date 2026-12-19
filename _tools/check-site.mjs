import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SITE_DIR = path.join(ROOT, 'site')
const PUBLIC_DIR = path.join(SITE_DIR, 'public')
const FIGS_JSON = path.join(SITE_DIR, '.vitepress', 'data', 'figs.json')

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
  const figsData = JSON.parse(fs.readFileSync(FIGS_JSON, 'utf8'))
  const mdFiles = walkMd(SITE_DIR)

  let errors = 0
  let totalImgs = 0
  let totalFigRefs = 0
  let totalCallouts = 0

  for (const file of mdFiles) {
    const rel = path.relative(SITE_DIR, file).replace(/\\/g, '/')
    const text = fs.readFileSync(file, 'utf8')

    // 1. Check all local <img src="/figs/..."> exist
    const imgRe = /<img\b[^>]*\bsrc="(\/figs\/[^"]+)"/gi
    let m
    while ((m = imgRe.exec(text)) !== null) {
      totalImgs++
      const imgPath = path.join(PUBLIC_DIR, m[1].replace(/^\//, ''))
      if (!fs.existsSync(imgPath)) {
        console.error(`[MISSING IMG] ${rel}: ${m[1]}`)
        errors++
      }
    }

    // 2. Check all <FigRef figs="..."> match figs.json
    const refRe = /<FigRef\b[^>]*\bfigs="([^"]+)"/gi
    while ((m = refRe.exec(text)) !== null) {
      totalFigRefs++
      const keys = m[1].split(/[\s,;]+/).filter(Boolean)
      for (const k of keys) {
        if (!figsData[k]) {
          console.error(`[UNKNOWN FIGREF] ${rel}: figs="${k}" not found in figs.json`)
          errors++
        }
      }
    }

    // 3. Check balanced <CalloutBox> tags
    const openCalls = (text.match(/<CalloutBox\b/g) || []).length
    const closeCalls = (text.match(/<\/CalloutBox>/g) || []).length
    totalCallouts += openCalls
    if (openCalls !== closeCalls) {
      console.error(`[UNBALANCED CALLOUT] ${rel}: ${openCalls} open vs ${closeCalls} close`)
      errors++
    }

    // 4. Check balanced <figure> tags
    const openFigs = (text.match(/<figure\b/g) || []).length
    const closeFigs = (text.match(/<\/figure>/g) || []).length
    if (openFigs !== closeFigs) {
      console.error(`[UNBALANCED FIGURE] ${rel}: ${openFigs} open vs ${closeFigs} close`)
      errors++
    }

    // 5. Check leftover raw pandoc scratch paths
    if (text.includes('scratch\\media') || text.includes('scratch/media')) {
      console.error(`[LEFTOVER SCRATCH PATH] ${rel}`)
      errors++
    }

    // 6. Check blank lines or <blockquote> inside <table>
    const tableRe = /<table\b[\s\S]*?<\/table>/gi
    while ((m = tableRe.exec(text)) !== null) {
      if (/\n\s*\n/.test(m[0])) {
        console.error(`[BLANK LINE IN TABLE] ${rel}`)
        errors++
      }
      if (/<\/?blockquote>/i.test(m[0])) {
        console.error(`[BLOCKQUOTE IN TABLE] ${rel}`)
        errors++
      }
    }

    // 7. Warn on leftover obvious OCR artifacts
    const ocrRe = /(?<![\p{L}\p{N}])(cùa|cứa|trẽn|mộl|phầu|phảu|dộng|thẩn|phẩn|nhài|nầm)(?![\p{L}\p{N}])|[■□]|<!--\s*-->/gu
    const ocrHits = text.match(ocrRe)
    if (ocrHits && ocrHits.length > 0) {
      console.warn(`[OCR WARN] ${rel}: ${ocrHits.length} potential hit(s) (${[...new Set(ocrHits)].slice(0, 5).join(', ')})`)
    }
  }

  console.log(`check-site: scanned ${mdFiles.length} files | ${totalImgs} images | ${totalFigRefs} FigRefs | ${totalCallouts} CalloutBoxes | ${errors} error(s)`)
  if (errors > 0) process.exit(1)
}

main()
