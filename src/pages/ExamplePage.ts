import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { TodoFooterComponent } from '../components/ExampleComponent.js';
import { BasePage } from './BasePage.js';

/**
 * Example page object for the Playwright TodoMVC demo application.
 * Replace this with application-specific page objects in client projects.
 *
 * Demo URL: https://demo.playwright.dev/todomvc
 */
export class ExamplePage extends BasePage {
  readonly footer: TodoFooterComponent;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;
  readonly clearCompletedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.footer = new TodoFooterComponent(page);
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.todoCount = page.getByTestId('todo-count');
    this.filterAll = page.getByRole('link', { name: 'All' });
    this.filterActive = page.getByRole('link', { name: 'Active' });
    this.filterCompleted = page.getByRole('link', { name: 'Completed' });
    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed',
    });
  }

  async addTodo(title: string): Promise<void> {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(titles: string[]): Promise<void> {
    for (const title of titles) {
      await this.addTodo(title);
    }
  }

  async getTodoTitles(): Promise<string[]> {
    return this.todoItems.locator('label').allTextContents();
  }

  async markTodoComplete(title: string): Promise<void> {
    const todo = this.todoItems.filter({ hasText: title });
    await todo.getByRole('checkbox').check();
  }

  async showActiveTodos(): Promise<void> {
    await this.filterActive.click();
  }

  async showCompletedTodos(): Promise<void> {
    await this.filterCompleted.click();
  }

  async showAllTodos(): Promise<void> {
    await this.filterAll.click();
  }

  async clearCompleted(): Promise<void> {
    await this.clearCompletedButton.click();
  }

  async expectTodoCount(expected: number): Promise<void> {
    await expect(this.todoItems).toHaveCount(expected);
  }

  async expectTodoVisible(title: string): Promise<void> {
    await expect(this.todoItems.filter({ hasText: title })).toBeVisible();
  }

  async expectRemainingCount(expected: number): Promise<void> {
    const text = expected === 1 ? `${expected} item left` : `${expected} items left`;
    await expect(this.todoCount).toHaveText(text);
  }
}
