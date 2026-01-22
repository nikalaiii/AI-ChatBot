import { ValidationError } from '../errors/validation.error';

/**
 * Message validation utility
 * Follows Single Responsibility Principle
 */
export class MessageValidator {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 10000;

  public static validate(message: string): void {
    if (!message || typeof message !== 'string') {
      throw new ValidationError('Message must be a non-empty string', 'message');
    }

    const trimmed = message.trim();
    if (trimmed.length < this.MIN_LENGTH) {
      throw new ValidationError('Message cannot be empty', 'message');
    }

    if (trimmed.length > this.MAX_LENGTH) {
      throw new ValidationError(
        `Message exceeds maximum length of ${this.MAX_LENGTH} characters`,
        'message',
      );
    }
  }
}
