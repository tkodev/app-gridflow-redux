import { spawnSync } from 'node:child_process'

if (!process.argv.includes('--confirm-local-reset')) {
  console.error('This deletes local Gridflow data. Run pnpm db:reset --confirm-local-reset to proceed.')
  process.exit(1)
}
const result = spawnSync('pnpm', ['exec', 'supabase', 'db', 'reset', '--local'], { stdio: 'inherit' })
process.exit(result.status ?? 1)
