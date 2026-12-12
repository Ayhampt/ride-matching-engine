export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

export class InternalServerError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 500;
    this.name = "InternalServerError";
  }
}

export class BadRequestError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 400;
    this.name = "BadRequestError";
  }
}

export class NotFoundError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 404;
    this.name = "NotFoundError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 401;
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 403;
    this.name = "ForbiddenError";
  }
}

export class ConflictError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 409;
    this.name = "ConflictError";
  }
}

export class NotImplementedError extends AppError {
  constructor(message) {
    super(message);
    this.statusCode = 501;
    this.name = "NotImplementedError";
  }
}
