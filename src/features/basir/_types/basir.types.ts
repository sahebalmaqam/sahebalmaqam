export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  id: string;
}

export interface BasirChatResponse {
  response?: string;
  error?: string;
  details?: string;
}
