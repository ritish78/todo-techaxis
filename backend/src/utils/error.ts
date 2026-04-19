export class AppError extends Error {
  name: string;
  message: string;
  statusCode: number;

  constructor(name: string, message: string, statusCode: number) {
    super(message);
    this.name = name;
    this.message = message;
    this.statusCode = statusCode;
  }
}

export class EnvironmentVariableError extends AppError {
  constructor(message: string) {
    super("Environment Variable Error", message, 500);
  }
}

export class BadRequestError extends AppError {
  constructor(message: string) {
    super("Bad Request Error", message, 400);
  }
}

export class AuthError extends AppError {
  constructor(message: string, statusCode: number) {
    super("Auth Errir", message, statusCode);
  }
}
