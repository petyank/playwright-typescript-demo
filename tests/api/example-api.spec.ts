import { test, expect } from '../../src/fixtures/testFixtures.js';
import { generateUniqueLabel } from '../../src/utils/dataUtils.js';

/**
 * API example tests using JSONPlaceholder public demo service.
 * Demonstration only — replace with client API tests in real projects.
 *
 * Demo API: https://jsonplaceholder.typicode.com
 */
test.describe('JSONPlaceholder API', () => {
  test('GET /posts/:id should return a valid post', async ({ apiClient }) => {
    // Act
    const post = await apiClient.getPost(1);

    // Assert
    expect(post.id).toBe(1);
    expect(post.userId).toBeGreaterThan(0);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('POST /posts should create a post with echoed payload', async ({ apiClient, testData }) => {
    // Arrange
    const payload = {
      ...testData.samplePost,
      title: generateUniqueLabel('post'),
    };

    // Act
    const created = await apiClient.createPost(payload);

    // Assert
    expect(created.id).toBeGreaterThan(0);
    expect(created.title).toBe(payload.title);
    expect(created.body).toBe(payload.body);
    expect(created.userId).toBe(payload.userId);
  });

  test('GET /posts/:id should return 404 for non-existent resource', async ({ apiClient }) => {
    // Act
    const response = await apiClient.getNonExistentPost(999_999);

    // Assert
    expect(response.status()).toBe(404);
  });
});
