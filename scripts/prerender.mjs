// Injects the server-rendered app into dist/index.html after `vite build`.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const htmlPath = path.join(root, "dist", "index.html")
const ssrDir = path.join(root, "dist-ssr")

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href)
const appHtml = render()
const template = fs.readFileSync(htmlPath, "utf8")
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error("prerender: #root placeholder not found in dist/index.html")
fs.writeFileSync(htmlPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: wrote ${appHtml.length} chars of HTML into dist/index.html`)
