import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { env } from '../config/env';

export class ReqresClient {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: env.baseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': env.apiKey,
      },
      // Returns true for all statuses, preventing Axios from throwing errors on 4xx/5xx responses
      validateStatus: () => true,
    });
  }

  async createUser(payload: object): Promise<AxiosResponse> {
    return this.client.post('/users', payload);
  }

  async getUsersByPage(page: number): Promise<AxiosResponse> {
    return this.client.get(`/users`, { params: { page } });
  }

  async updateUser(userId: number, payload: object): Promise<AxiosResponse> {
    return this.client.put(`/users/${userId}`, payload);
  }

  async getUserById(userId: number): Promise<AxiosResponse> {
    return this.client.get(`/users/${userId}`);
  }

  async deleteUser(userId: number): Promise<AxiosResponse> {
    return this.client.delete(`/users/${userId}`);
  }
}
