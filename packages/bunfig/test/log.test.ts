import { afterEach, describe, expect, it, spyOn } from 'bun:test'
import { log } from '../src/log'

describe('log', () => {
  const written = spyOn(console, 'error').mockImplementation(() => {})
  const printed = spyOn(console, 'log').mockImplementation(() => {})
  afterEach(() => {
    written.mockClear()
    printed.mockClear()
  })

  it('says what went wrong, not only that something did', () => {
    log.error('Configuration loading failed after 3ms:', [new Error('Unexpected token')])
    expect(written.mock.calls[0]![0]).toContain('Configuration loading failed after 3ms: Unexpected token')
  })

  it('leaves stdout to the program', () => {
    log.info('searching')
    log.success('loaded')
    log.warn('slow')
    expect(written).toHaveBeenCalledTimes(3)
    expect(printed).not.toHaveBeenCalled()
  })
})
