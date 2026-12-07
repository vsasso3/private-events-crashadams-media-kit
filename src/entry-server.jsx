import { renderToString } from "react-dom/server"
import App from "./App.jsx"

// Renders the page to HTML at build time so the content is in the page itself,
// not only added by JavaScript after it loads (link previews, email scanners,
// search engines and other non-browser readers can see it).
export function render() {
  return renderToString(<App />)
}
