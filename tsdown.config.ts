import { defineConfig } from 'tsdown/config'

// Using a template literal for `entry` instead of a plain string literal
// triggers the crash. Change the backticks to single quotes and knip runs fine.
export default defineConfig({ entry: `src/index.ts` })
