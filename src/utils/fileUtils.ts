import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export function readJsonFile<T>(relativePath: string): T {
  const absolutePath = resolve(process.cwd(), relativePath);
  const raw = readFileSync(absolutePath, 'utf-8');
  return JSON.parse(raw) as T;
}

export function writeJsonFile(relativePath: string, data: unknown): void {
  const absolutePath = resolve(process.cwd(), relativePath);
  ensureDirectoryExists(dirname(absolutePath));
  writeFileSync(absolutePath, `${JSON.stringify(data, null, 2)}\n`, 'utf-8');
}

export function writeTextFile(relativePath: string, content: string): void {
  const absolutePath = resolve(process.cwd(), relativePath);
  ensureDirectoryExists(dirname(absolutePath));
  writeFileSync(absolutePath, content, 'utf-8');
}

function ensureDirectoryExists(directoryPath: string): void {
  if (!existsSync(directoryPath)) {
    mkdirSync(directoryPath, { recursive: true });
  }
}
