import { existsSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

if (Number(process.versions.node.split('.')[0]) !== 24) {
  console.error('Use Node 24, matching .node-version.')
  process.exit(1)
}

for (const app of ['web', 'api', 'worker', 'mobile']) {
  const path = `apps/${app}/.env`
  const template = `apps/${app}/.env.example`
  if (!existsSync(path) && existsSync(template)) copyFileSync(template, path)
}

const status = spawnSync('pnpm', ['exec', 'supabase', 'status', '--output', 'json'], {
  encoding: 'utf8', timeout: 15_000
})
if (status.status !== 0) {
  console.info('Environment templates prepared. Start OrbStack, then run pnpm db:start and pnpm setup.')
  process.exit(0)
}

const values = JSON.parse(status.stdout)
const url = values.API_URL
const key = values.ANON_KEY
if (typeof url !== 'string' || typeof key !== 'string') {
  console.error('Local Supabase did not report API_URL and ANON_KEY. Fill app .env files manually.')
  process.exit(1)
}
for (const app of ['web', 'api', 'mobile']) {
  const path = `apps/${app}/.env`
  const prefix = app === 'web' ? 'NEXT_PUBLIC_' : app === 'mobile' ? 'EXPO_PUBLIC_' : ''
  let content = readFileSync(path, 'utf8')
  for (const [name, value] of Object.entries({ SUPABASE_URL: url, SUPABASE_ANON_KEY: key })) {
    const envName = `${prefix}${name}`
    const match = content.match(new RegExp(`^${envName}=(.*)$`, 'm'))
    const old = match?.[1] ?? ''
    if (old && old !== 'http://127.0.0.1:54321' && !old.includes('your-project-id') && old !== 'your-anon-key') continue
    const line = `${envName}=${value}`
    content = match ? content.replace(match[0], line) : `${content}\n${line}\n`
  }
  writeFileSync(path, content, { mode: 0o600 })
}
console.info('Local publishable Supabase configuration prepared. Existing custom values preserved.')
