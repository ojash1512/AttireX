
import type { ApiValidationError } from "../types/api";

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: ApiValidationError[];

  constructor(
    statusCode: number,
    message: string,
    errors: ApiValidationError[] = []
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }

  get isUnauthorized(): boolean {
    return this.statusCode === 401;
  }

  get isForbidden(): boolean {
    return this.statusCode === 403;
  }

  get isNotFound(): boolean {
    return this.statusCode === 404;
  }

  get isValidationError(): boolean {
    return this.statusCode === 400;
  }

  get isServerError(): boolean {
    return this.statusCode >= 500;
  }

  get isNetworkError(): boolean {
    return this.statusCode === 0;
  }

  get isTimeout(): boolean {
    return this.statusCode === 408;
  }
}
