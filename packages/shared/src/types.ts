export interface Planner {
  id: string;
  name: string;
  userId: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  plannerId: string;
}

export interface Event {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  plannerId: string;
}

export interface Note {
  id: string;
  content: string;
  plannerId: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

export interface Conversation {
  id: string;
  userId: string;
  messages: Message[];
}
