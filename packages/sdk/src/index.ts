import { ofetch } from 'ofetch';
import type { CreateTaskInput, Task } from '@daito/shared';

interface ClientConfig {
  baseUrl: string;
  getToken?: () => Promise<string | null>;
}

export const createClient = (config: ClientConfig) => {
  const fetcher = ofetch.create({
    baseURL: config.baseUrl,
    async onRequest({ options }) {
      if (config.getToken) {
        const token = await config.getToken();
        if (token) {
          options.headers = {
            ...options.headers,
            Authorization: `Bearer ${token}`,
          };
        }
      }
    },
  });

  return {
    health: () => fetcher<{ ok: boolean }>('/health'),
    createTask: (input: CreateTaskInput) => fetcher<Task>('/v1/planner/tasks', {
      method: 'POST',
      body: input
    }),
  };
};

export type DaitoClient = ReturnType<typeof createClient>;
