import { createLogger } from './logger.js';

const logger = createLogger({ prefix: 'retry' });

export interface RetryOptions {
  maxAttempts?: number;
  delayMs?: number;
  label?: string;
}

/**
 * Retries a non-Playwright async operation when transient failures are expected
 * (e.g. file I/O, external tooling). Do not use for UI interactions — Playwright
 * handles auto-waiting and built-in retries.
 */
export async function retryAsync<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> {
  const maxAttempts = options.maxAttempts ?? 3;
  const delayMs = options.delayMs ?? 500;
  const label = options.label ?? 'operation';

  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt === maxAttempts) {
        break;
      }
      logger.warn(`${label} failed (attempt ${attempt}/${maxAttempts}), retrying in ${delayMs}ms`);
      await sleep(delayMs);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`${label} failed after ${maxAttempts} attempts`);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
