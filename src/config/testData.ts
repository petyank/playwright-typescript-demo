import { readJsonFile } from '../utils/fileUtils.js';

export interface ExampleTodo {
  title: string;
  completed: boolean;
}

export interface ExampleTestData {
  todos: ExampleTodo[];
  samplePost: {
    title: string;
    body: string;
    userId: number;
  };
}

let cachedTestData: ExampleTestData | undefined;

export function getExampleTestData(): ExampleTestData {
  if (!cachedTestData) {
    cachedTestData = readJsonFile<ExampleTestData>('test-data/example.json');
  }
  return cachedTestData;
}

export function resetTestDataCache(): void {
  cachedTestData = undefined;
}
