export type TestEnvironment = 'local' | 'test' | 'staging';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface AppConfig {
  baseUrl: string;
  apiBaseUrl: string;
  testEnv: TestEnvironment;
  headless: boolean;
  logLevel: LogLevel;
}

export interface ApiResponseMeta {
  status: number;
  ok: boolean;
}

export interface TestUser {
  email: string;
  password: string;
  displayName?: string;
}

export type Nullable<T> = T | null;
