/**
 * Custom error class for OpenAI API errors
 * Follows OOP principles with proper error inheritance
 */
export class OpenAIAPIError extends Error {
  public readonly code: string;
  public readonly statusCode?: number;

  constructor(message: string, code: string = 'OPENAI_API_ERROR', statusCode?: number) {
    super(message);
    this.name = 'OpenAIAPIError';
    this.code = code;
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, OpenAIAPIError.prototype);
  }
}
