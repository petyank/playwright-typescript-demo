import { test as base, expect } from '@playwright/test';
import { JsonPlaceholderClient } from '../api/clients/JsonPlaceholderClient.js';
import { getExampleTestData, type ExampleTestData } from '../config/testData.js';
import { ExamplePage } from '../pages/ExamplePage.js';
import type { TestUser } from '../types/common.js';

/**
 * Custom Playwright fixtures demonstrating reusable test dependencies.
 *
 * Client projects typically extend this file to add:
 * - authenticated user sessions (storageState)
 * - role-specific users (admin, viewer, etc.)
 * - application-specific page objects and API clients
 * - database seeding or teardown hooks
 */

type TestFixtures = {
  examplePage: ExamplePage;
  apiClient: JsonPlaceholderClient;
  testData: ExampleTestData;
  /** Placeholder fixture for future authenticated sessions */
  authenticatedUser: TestUser;
};

export const test = base.extend<TestFixtures>({
  examplePage: async ({ page }, use) => {
    const examplePage = new ExamplePage(page);
    await use(examplePage);
  },

  apiClient: async ({ request }, use) => {
    const client = new JsonPlaceholderClient(request);
    await use(client);
  },

  // eslint-disable-next-line no-empty-pattern -- Playwright requires object destructuring
  testData: async ({}, use) => {
    const data = getExampleTestData();
    await use(data);
  },

  // eslint-disable-next-line no-empty-pattern -- Playwright requires object destructuring
  authenticatedUser: async ({}, use) => {
    /**
     * Placeholder for authenticated state.
     * In client projects, replace with real credentials from env vars
     * and optionally use storageState from a global setup project.
     */
    const user: TestUser = {
      email: process.env.TEST_USER_EMAIL ?? 'demo-user@example.test',
      password: process.env.TEST_USER_PASSWORD ?? 'demo-password',
      displayName: 'Demo User',
    };
    await use(user);
  },
});

export { expect };
