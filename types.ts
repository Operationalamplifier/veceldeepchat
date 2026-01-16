export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  isError?: boolean;
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  iconName: 'Brain' | 'Code' | 'PenTool' | 'Languages' | 'Terminal' | 'Stethoscope';
  gradient: string;
}

export interface ChatSession {
  id: string;
  personaId: string;
  messages: Message[];
  title: string;
  updatedAt: number;
}

export interface ApiConfig {
  apiKey: string;
  model: 'deepseek-chat' | 'deepseek-reasoner';
}