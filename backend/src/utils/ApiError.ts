
export class ApiError extends Error {
  public readonly success = false

  constructor(
    public readonly statusCode: number,
    message: string = 'Something went wrong',
    public readonly errors: unknown[] = []
  ) {
    super(message)

    this.name = 'ApiError'

    Error.captureStackTrace(this, this.constructor)
  }
}
