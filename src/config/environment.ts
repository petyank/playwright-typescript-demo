import type { AppConfig, LogLevel, TestEnvironment } from '../types/common.js';

const VALID_ENVIRONMENTS: TestEnvironment[] = ['local', 'test', 'staging'];
const VALID_LOG_LEVELS: LogLevel[] = ['debug', 'info', 'warn', 'error'];

function parseBoolean(value: string | undefined, defaultValue: boolean): boolean {
  if (value === undefined || value === '') {
    return defaultValue;
  }

  const normalized = value.toLowerCase();
  if (normalized === 'true' || normalized === '1') {
    return true;
  }
  if (normalized === 'false' || normalized === '0') {
    return false;
  }

  throw new Error(`Invalid boolean value "${value}". Expected true/false or 1/0.`);
}

function requireEnv(name: string, value: string | undefined): string {
  if (!value || value.trim() === '') {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        `Copy .env.example to .env and set a value.`,
    );
  }
  return value.trim();
}

function parseTestEnvironment(value: string): TestEnvironment {
  if (!VALID_ENVIRONMENTS.includes(value as TestEnvironment)) {
    throw new Error(
      `Invalid TEST_ENV "${value}". Expected one of: ${VALID_ENVIRONMENTS.join(', ')}.`,
    );
  }
  return value as TestEnvironment;
}

function parseLogLevel(value: string | undefined): LogLevel {
  const level = (value ?? 'info').toLowerCase() as LogLevel;
  if (!VALID_LOG_LEVELS.includes(level)) {
    throw new Error(
      `Invalid LOG_LEVEL "${value}". Expected one of: ${VALID_LOG_LEVELS.join(', ')}.`,
    );
  }
  return level;
}

function buildConfig(): AppConfig {
  const testEnv = parseTestEnvironment(process.env.TEST_ENV?.trim() ?? 'local');

  return {
    baseUrl: requireEnv('BASE_URL', process.env.BASE_URL),
    apiBaseUrl: requireEnv('API_BASE_URL', process.env.API_BASE_URL),
    testEnv,
    headless: parseBoolean(process.env.HEADLESS, true),
    logLevel: parseLogLevel(process.env.LOG_LEVEL),
  };
}

let cachedConfig: AppConfig | undefined;

export function getConfig(): AppConfig {
  if (!cachedConfig) {
    cachedConfig = buildConfig();
  }
  return cachedConfig;
}

export function resetConfigCache(): void {
  cachedConfig = undefined;
}

export function validateConfig(): AppConfig {
  return getConfig();
}

export function getRequiredEnvVars(): string[] {
  return ['BASE_URL', 'API_BASE_URL'];
}
