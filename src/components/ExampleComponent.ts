import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Example reusable component representing the TodoMVC footer area.
 * Demonstrates composition: page objects delegate shared UI to components
 * instead of duplicating locator logic.
 *
 * In client projects, create components for headers, nav bars, modals, toasts, etc.
 */
export class TodoFooterComponent {
  readonly root: Locator;
  readonly todoCount: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;
  readonly clearCompletedButton: Locator;

  constructor(private readonly page: Page) {
    this.root = page.locator('.footer');
    this.todoCount = page.getByTestId('todo-count');
    this.filterAll = page.getByRole('link', { name: 'All' });
    this.filterActive = page.getByRole('link', { name: 'Active' });
    this.filterCompleted = page.getByRole('link', { name: 'Completed' });
    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed',
    });
  }

  async expectVisible(): Promise<void> {
    await expect(this.root).toBeVisible();
  }

  async expectFiltersVisible(): Promise<void> {
    await expect(this.filterAll).toBeVisible();
    await expect(this.filterActive).toBeVisible();
    await expect(this.filterCompleted).toBeVisible();
  }

  async expectRemainingCount(expected: number): Promise<void> {
    const text = expected === 1 ? `${expected} item left` : `${expected} items left`;
    await expect(this.todoCount).toHaveText(text);
  }
}
