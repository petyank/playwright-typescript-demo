import { expect } from '@playwright/test';
import type { APIResponse } from '@playwright/test';

export async function assertStatus(response: APIResponse, expectedStatus: number): Promise<void> {
  expect(response.status()).toBe(expectedStatus);
}

export async function assertJsonShape<T>(
  response: APIResponse,
  guard: (value: unknown) => value is T,
): Promise<T> {
  const body: unknown = await response.json();
  expect(guard(body)).toBe(true);
  if (!guard(body)) {
    throw new Error('Response body failed shape validation');
  }
  return body;
}

export async function parseJsonBody<T>(response: APIResponse): Promise<T> {
  return (await response.json()) as T;
}
