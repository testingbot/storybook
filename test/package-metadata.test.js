import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const pkg = require('../package.json')

/**
 * The Storybook integration catalog (storybook.js.org/integrations) indexes
 * npm packages that carry the `storybook-addon` keyword, and reads the display
 * name, icon and frameworks from the `storybook` block. A typo here does not
 * fail anything else: the package just never shows up in the catalog. The
 * 0.1.0 draft had `storybook-addons` (plural) for exactly that reason.
 */

test('package carries the keyword the Storybook catalog indexes on', () => {
  assert.ok(Array.isArray(pkg.keywords), 'keywords must be an array')
  assert.ok(
    pkg.keywords.includes('storybook-addon'),
    'keywords must include "storybook-addon" (singular) or the catalog will not list the addon',
  )
})

test('package has the catalog metadata block', () => {
  const meta = pkg.storybook
  assert.ok(meta, 'package.json needs a "storybook" block')
  assert.equal(typeof meta.displayName, 'string')
  assert.ok(meta.displayName.length > 0)
  assert.match(meta.icon, /^https:\/\//, 'icon must be an absolute https URL')
  assert.ok(Array.isArray(meta.supportedFrameworks) && meta.supportedFrameworks.length > 0)
})

test('package publishes publicly with provenance', () => {
  assert.equal(pkg.publishConfig?.access, 'public')
  assert.equal(pkg.publishConfig?.provenance, true)
})

test('peer range covers the Storybook majors this addon is verified on', () => {
  const range = pkg.peerDependencies?.storybook ?? ''
  assert.match(range, /\^10/)
  assert.match(range, /\^11/)
})
