/*
 * Renders components in the installed Google Chrome: the Logo for the favicon files, and OgImage for the link
 * preview image.
 * Usage: npm run site-images [-- <output dir>]  (an output dir gets every file, preview image included)
 */
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

import { chromium } from "playwright-core"
import { createServer } from "vite"

const webDir = fileURLToPath(new URL("../..", import.meta.url))
const outDir = path.resolve(process.argv[2] ?? path.join(webDir, "public/favicon"))

// At the site root by default, beside the favicon folder
const ogFile = path.join(process.argv[2] ? outDir : path.join(webDir, "public"), "og-image.png")
const OG_SIZE = { width: 1200, height: 630 }

const PNG_FILES = {
  "favicon-16x16.png": 16,
  "favicon-32x32.png": 32,
  "apple-touch-icon.png": 180,
  "android-chrome-192x192.png": 192,
  "android-chrome-512x512.png": 512,
}
const ICO_SIZES = [16, 32, 48]

// A fresh page per size: resizing one page can screenshot a half-repainted frame
async function renderPng(browser, url, { width, height }, selector) {
  const page = await browser.newPage({ viewport: { width, height } })
  const errors = []
  page.on("pageerror", (error) => errors.push(error))

  await page.goto(url)
  await page.waitForSelector(selector, { timeout: 10_000 }).catch((error) => {
    throw errors[0] ?? error
  })
  await page.evaluate(() => document.fonts.ready)
  // A screenshot doesn't wait for photos on its own; decode() also fails on a broken one
  await page.evaluate(() => Promise.all(Array.from(document.images, (image) => image.decode())))

  const png = await page.screenshot({ type: "png" })
  await page.close()
  return png
}

// An .ico is a 6-byte header, a 16-byte entry per image, then the images (PNG is allowed)
function toIco(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(images.length, 4)

  let offset = header.length
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index
    header.writeUInt8(size, entry) // width
    header.writeUInt8(size, entry + 1) // height
    header.writeUInt16LE(1, entry + 4) // color planes
    header.writeUInt16LE(32, entry + 6) // bits per pixel
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })

  return Buffer.concat([header, ...images.map(({ png }) => png)])
}

async function main() {
  const server = await createServer({ root: webDir, logLevel: "warn" })
  let browser

  try {
    await server.listen()
    browser = await chromium.launch({ channel: "chrome" })

    const url = new URL("scripts/site-images/index.html", server.resolvedUrls.local[0]).href

    await mkdir(outDir, { recursive: true })

    for (const [file, size] of Object.entries(PNG_FILES)) {
      await writeFile(path.join(outDir, file), await renderPng(browser, url, { width: size, height: size }, "svg"))
    }

    const icoImages = []
    for (const size of ICO_SIZES) {
      icoImages.push({ size, png: await renderPng(browser, url, { width: size, height: size }, "svg") })
    }
    await writeFile(path.join(outDir, "favicon.ico"), toIco(icoImages))

    await writeFile(ogFile, await renderPng(browser, `${url}?asset=og`, OG_SIZE, "img"))

    console.log(`Wrote ${Object.keys(PNG_FILES).length + 1} files to ${outDir}`)
    console.log(`Wrote ${ogFile}`)
  } finally {
    await browser?.close()
    await server.close()
  }
}

await main()
