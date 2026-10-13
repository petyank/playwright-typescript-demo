export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface CreatePostPayload {
  title: string;
  body: string;
  userId: number;
}

export interface CreatePostResponse extends CreatePostPayload {
  id: number;
}

export function isPost(value: unknown): value is Post {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.userId === 'number' &&
    typeof record.id === 'number' &&
    typeof record.title === 'string' &&
    typeof record.body === 'string'
  );
}

export function isCreatePostResponse(value: unknown): value is CreatePostResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.userId === 'number' &&
    typeof record.id === 'number' &&
    typeof record.title === 'string' &&
    typeof record.body === 'string'
  );
}
