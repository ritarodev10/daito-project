import { Elysia } from 'elysia';
import { CreateTaskSchema } from '@daito/shared';

const app = new Elysia()
  .get('/health', () => ({ ok: true }))
  .get('/v1/version', () => ({ version: '0.0.1', env: process.env.NODE_ENV }))
  
  // Planner routes
  .group('/v1/planner', app => 
    app
      .get('/', () => 'Planner root')
      .post('/tasks', ({ body }) => {
        // In a real app, logic to save task would go here
        return {
          id: 'task_123',
          title: body.title,
          plannerId: body.plannerId,
          completed: body.completed
        };
      }, {
        body: CreateTaskSchema
      })
  )

  // Other placeholder groups
  .group('/v1/conversations', app => app.get('/', () => 'Conversations'))
  .group('/v1/exports', app => app.get('/', () => 'Exports'))
  .group('/v1/billing', app => app.get('/', () => 'Billing'))
  .group('/v1/affiliate', app => app.get('/', () => 'Affiliate'))
  
  // Jobs (QStash callbacks)
  .group('/jobs', app => 
    app.post('/*', ({ request }) => {
      // TODO: Verify signature
      return { received: true };
    })
  )
  .listen(3001);

console.log(`🦊 API is running at ${app.server?.hostname}:${app.server?.port}`);
