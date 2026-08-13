/**
 * Typed errors the API layer knows how to turn into the right HTTP status.
 * A route handler throws one of these; `withErrorHandling` (api-response.ts)
 * catches it once, in one place, instead of every handler hand-rolling
 * try/catch + status codes.
 */

export class UnauthorizedError extends Error {
  constructor(message = "Authentication required") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Not allowed") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends Error {
  constructor(message = "Not found") {
    super(message);
    this.name = "NotFoundError";
  }
}
