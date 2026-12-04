// Waits until the given Storybooks answer, so the main Storybook started by
// `npm run dev` only starts once the React and Angular ones it composes are
// up.
//
// Storybook checks each ref once, when it starts: a ref that does not answer
// yet is fetched by the browser with credentials, which the ref's dev server
// (`Access-Control-Allow-Origin: *`) refuses, and the sidebar shows "Oh no!
// Something went wrong loading this Storybook" until the main Storybook is
// restarted.
//
// Usage: node scripts/wait-for-storybooks.mjs <url>... (default: the React and
// Angular dev servers)

const urls = process.argv.slice(2)
if (urls.length === 0)
  urls.push('http://localhost:6008', 'http://localhost:6007')

const TIMEOUT_MS = 5 * 60 * 1000
const INTERVAL_MS = 1000

const isUp = async (url) => {
  try {
    const response = await fetch(`${url}/index.json`, {
      signal: AbortSignal.timeout(3000),
    })
    return response.ok
  } catch {
    return false
  }
}

const deadline = Date.now() + TIMEOUT_MS
const pending = new Set(urls)
console.log(`Waiting for ${urls.join(', ')}…`)
while (pending.size > 0 && Date.now() < deadline) {
  for (const url of pending) if (await isUp(url)) pending.delete(url)
  if (pending.size > 0)
    await new Promise((resolve) => setTimeout(resolve, INTERVAL_MS))
}

if (pending.size > 0)
  // Start anyway: the main Storybook works on its own, without these refs.
  console.warn(
    `Still not answering, starting anyway: ${[...pending].join(', ')}`,
  )
