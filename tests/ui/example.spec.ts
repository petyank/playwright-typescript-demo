import { test, expect } from '../../src/fixtures/testFixtures.js';
import { generateUniqueLabel } from '../../src/utils/dataUtils.js';

/**
 * UI example tests using the Playwright TodoMVC demo application.
 * Demonstration only — replace with client application tests in real projects.
 *
 * Demo URL: https://demo.playwright.dev/todomvc
 */
test.describe('TodoMVC UI', () => {
  test.beforeEach(async ({ examplePage }) => {
    await examplePage.goto('/todomvc');
  });

  test('should add a todo and display it in the list', async ({ examplePage }) => {
    // Arrange
    const todoTitle = generateUniqueLabel('todo');

    // Act
    await examplePage.addTodo(todoTitle);

    // Assert
    await examplePage.expectTodoVisible(todoTitle);
    await examplePage.expectRemainingCount(1);
    await expect(examplePage.todoItems).toHaveCount(1);
  });

  test('should manage multiple todos with filters', async ({ examplePage, testData }) => {
    // Arrange
    const first = testData.todos[0]!.title;
    const second = testData.todos[1]!.title;
    await examplePage.addTodos([first, second]);
    await examplePage.markTodoComplete(first);

    // Act
    await examplePage.showActiveTodos();

    // Assert
    await examplePage.expectTodoCount(1);
    await examplePage.expectTodoVisible(second);
    await expect(examplePage.todoItems.filter({ hasText: first })).toHaveCount(0);

    // Act
    await examplePage.showCompletedTodos();

    // Assert
    await examplePage.expectTodoCount(1);
    await examplePage.expectTodoVisible(first);
  });

  test('should show footer controls after adding a todo', async ({ examplePage }) => {
    // Arrange & Act
    await examplePage.addTodo('Verify footer component');

    // Assert
    await examplePage.footer.expectVisible();
    await examplePage.footer.expectFiltersVisible();
    await examplePage.footer.expectRemainingCount(1);
    await expect(examplePage.footer.root).toBeVisible();
  });
});
