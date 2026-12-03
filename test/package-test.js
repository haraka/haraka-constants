import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'node:test'

const require = createRequire(import.meta.url)

describe('package entry', () => {
  it('import() exposes the constants and functions', async () => {
    const constants = await import('@haraka/constants')
    assert.equal(constants.DENY, 902)
    assert.equal(constants.deny, 902)
    assert.equal(typeof constants.import, 'function')
    assert.equal(typeof constants.translate, 'function')
  })

  it('require() returns the same API as import()', async () => {
    const constants = require('@haraka/constants')
    assert.deepEqual(
      Object.keys(constants).sort(),
      Object.keys(await import('@haraka/constants')).sort(),
    )
    const sandbox = {}
    constants.import(sandbox)
    assert.equal(sandbox.OK, 906)
  })

  it('rejects deep imports', async () => {
    await assert.rejects(import('@haraka/constants/index.js'), {
      code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
    })
    assert.throws(() => require('@haraka/constants/index.js'), {
      code: 'ERR_PACKAGE_PATH_NOT_EXPORTED',
    })
  })
})
