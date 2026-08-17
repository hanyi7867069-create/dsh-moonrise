import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const bundle = readFileSync(join(here, '../dist/client.js'), 'utf8')

test('moonrise bundle registers a valid theme factory', () => {
  let captured = null
  const window = {
    __ModuleLoader__: {
      load(entry) { captured = entry },
    },
  }
  const fn = new Function('window', bundle)
  fn(window)

  assert.ok(captured, 'bundle must call window.__ModuleLoader__.load')
  assert.equal(captured.id, 'dsh-moonrise')

  const plugin = captured.factory(() => {
    throw new Error('bundle should not require anything')
  })
  assert.equal(plugin.name, 'dsh-moonrise')
  assert.deepEqual(plugin.inject, ['theme'])

  let registered = null
  const applyCtx = {
    theme: {
      register(def) { registered = def },
      getTheme() {
        return { themes: [{ id: 'light' }, { id: 'dark' }, { id: 'moonrise' }] }
      },
    },
  }
  plugin.apply(applyCtx)

  assert.ok(registered, 'apply() must register a theme')
  assert.equal(registered.id, 'moonrise')
  assert.equal(registered.colorScheme, 'dark')
  assert.equal(registered.tokens['--dsw-alias-bg-base'], '#0d1017')
  assert.equal(registered.tokens['--dsw-alias-brand-primary'], '#f0b75f')
})
