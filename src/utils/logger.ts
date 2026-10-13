import type { LogLevel } from '../types/common.js';

const LOG_LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

export interface LoggerOptions {
  level?: LogLevel;
  prefix?: string;
}

export class Logger {
  private readonly level: LogLevel;
  private readonly prefix: string;

  constructor(options: LoggerOptions = {}) {
    this.level = options.level ?? 'info';
    this.prefix = options.prefix ?? '';
  }

  debug(message: string, ...meta: unknown[]): void {
    this.write('debug', message, meta);
  }

  info(message: string, ...meta: unknown[]): void {
    this.write('info', message, meta);
  }

  warn(message: string, ...meta: unknown[]): void {
    this.write('warn', message, meta);
  }

  error(message: string, ...meta: unknown[]): void {
    this.write('error', message, meta);
  }

  child(prefix: string): Logger {
    const combinedPrefix = this.prefix ? `${this.prefix}:${prefix}` : prefix;
    return new Logger({ level: this.level, prefix: combinedPrefix });
  }

  private write(level: LogLevel, message: string, meta: unknown[]): void {
    if (LOG_LEVEL_PRIORITY[level] < LOG_LEVEL_PRIORITY[this.level]) {
      return;
    }

    const timestamp = new Date().toISOString();
    const label = level.toUpperCase().padEnd(5);
    const scope = this.prefix ? `[${this.prefix}] ` : '';
    const suffix = meta.length > 0 ? ` ${meta.map((item) => JSON.stringify(item)).join(' ')}` : '';

    const output = level === 'error' || level === 'warn' ? console.error : console.log;

    output(`${timestamp} ${label} ${scope}${message}${suffix}`);
  }
}

export function createLogger(options?: LoggerOptions): Logger {
  return new Logger(options);
}
