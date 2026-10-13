import type { APIRequestContext, APIResponse } from '@playwright/test';
import { getConfig } from '../../config/environment.js';
import { createLogger } from '../../utils/logger.js';

export interface ApiClientOptions {
  baseUrl?: string;
  extraHeaders?: Record<string, string>;
}

/**
 * Reusable API client wrapping Playwright's APIRequestContext.
 * Extend or replace for client-specific authentication and endpoints.
 */
export class BaseApiClient {
  protected readonly logger = createLogger({ prefix: 'api' });

  constructor(
    protected readonly request: APIRequestContext,
    protected readonly options: ApiClientOptions = {},
  ) {}

  protected get baseUrl(): string {
    return this.options.baseUrl ?? getConfig().apiBaseUrl;
  }

  protected buildUrl(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.baseUrl.replace(/\/$/, '')}${normalizedPath}`;
  }

  protected get headers(): Record<string, string> {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...this.getAuthHeaders(),
      ...this.options.extraHeaders,
    };
  }

  /**
   * Override in client projects to inject auth tokens or API keys from env vars.
   * Never hardcode credentials here.
   */
  protected getAuthHeaders(): Record<string, string> {
    return {};
  }

  async get(path: string): Promise<APIResponse> {
    const url = this.buildUrl(path);
    this.logger.debug('GET', url);
    return this.request.get(url, { headers: this.headers });
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    const url = this.buildUrl(path);
    this.logger.debug('POST', url);
    return this.request.post(url, { headers: this.headers, data });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    const url = this.buildUrl(path);
    this.logger.debug('PUT', url);
    return this.request.put(url, { headers: this.headers, data });
  }

  async patch(path: string, data: unknown): Promise<APIResponse> {
    const url = this.buildUrl(path);
    this.logger.debug('PATCH', url);
    return this.request.patch(url, { headers: this.headers, data });
  }

  async delete(path: string): Promise<APIResponse> {
    const url = this.buildUrl(path);
    this.logger.debug('DELETE', url);
    return this.request.delete(url, { headers: this.headers });
  }
}
