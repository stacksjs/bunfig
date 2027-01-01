import process from 'node:process'

const COLORS = { info: 36, success: 32, warn: 33, error: 31 } as const

type Level = keyof typeof COLORS

/**
 * Write one of bunfig's own messages, with the reason behind it if there is one.
 *
 * Always to stderr: a program that reads a config may have output of its own
 * that others parse. bunfig is loaded by nearly everything at startup, so it
 * does not bring a logging library, which would look for a config of its own.
 */
function write(level: Level, message: string, errors: readonly Error[] = []): void {
  const hasColors = Boolean(process.stderr?.isTTY) && !process.env.NO_COLOR
  const tag = hasColors ? `\x1B[${COLORS[level]}m[bunfig]\x1B[0m` : '[bunfig]'
  const reasons = errors.map(error => error.message).filter(Boolean)
  console.error([tag, message, ...reasons].join(' '))
}

export const log = {
  info: (message: string): void => write('info', message),
  success: (message: string): void => write('success', message),
  warn: (message: string, errors?: readonly Error[]): void => write('warn', message, errors),
  error: (message: string, errors?: readonly Error[]): void => write('error', message, errors),
}
