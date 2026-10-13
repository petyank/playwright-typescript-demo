import { test, expect } from '../../src/fixtures/testFixtures.js';

/**
 * Smoke tests — minimal critical-path checks for quick sanity validation.
 * Run these after deployments or as a fast CI gate.
 */
test.describe('Smoke', () => {
  test('UI: TodoMVC demo loads and accepts input', async ({ examplePage }) => {
    // Arrange & Act
    await examplePage.goto('/todomvc');

    // Assert
    await expect(examplePage.newTodoInput).toBeVisible();
    await expect(examplePage.newTodoInput).toBeEditable();
  });

  test('API: JSONPlaceholder health check via GET /posts/1', async ({ apiClient }) => {
    // Act
    const post = await apiClient.getPost(1);

    // Assert
    expect(post.id).toBe(1);
    expect(post.title).toBeTruthy();
  });
});
