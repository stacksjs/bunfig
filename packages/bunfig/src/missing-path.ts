/** Only a missing path is an optional discovery miss. */
export function isMissingConfigPath(error: unknown): boolean {
  return error instanceof Error && 'code' in error
    && (error.code === 'ENOENT' || error.code === 'ENOTDIR')
}
