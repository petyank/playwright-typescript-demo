import type { APIRequestContext } from '@playwright/test';
import { assertJsonShape, assertStatus } from '../helpers/responseValidator.js';
import type { CreatePostPayload, CreatePostResponse, Post } from '../models/post.js';
import { isCreatePostResponse, isPost } from '../models/post.js';
import { BaseApiClient, type ApiClientOptions } from './BaseApiClient.js';

/**
 * Example API client for JSONPlaceholder demo service.
 * Replace with client-specific API clients in real projects.
 *
 * Demo API: https://jsonplaceholder.typicode.com
 */
export class JsonPlaceholderClient extends BaseApiClient {
  constructor(request: APIRequestContext, options?: ApiClientOptions) {
    super(request, options);
  }

  async getPost(id: number): Promise<Post> {
    const response = await this.get(`/posts/${id}`);
    await assertStatus(response, 200);
    return assertJsonShape(response, isPost);
  }

  async createPost(payload: CreatePostPayload): Promise<CreatePostResponse> {
    const response = await this.post('/posts', payload);
    await assertStatus(response, 201);
    return assertJsonShape(response, isCreatePostResponse);
  }

  async getNonExistentPost(id: number) {
    const response = await this.get(`/posts/${id}`);
    return response;
  }
}
