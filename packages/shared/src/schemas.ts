import { z } from 'zod';

export const CreateTaskSchema = z.object({
  title: z.string().min(1),
  plannerId: z.string().uuid(),
  completed: z.boolean().default(false),
});

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;

export const SendDashboardChatMessageSchema = z.object({
  message: z.string().min(1),
  conversationId: z.string().optional(),
});

export type SendDashboardChatMessageInput = z.infer<typeof SendDashboardChatMessageSchema>;
