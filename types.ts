
export enum AuthorType {
  USER = 'user',
  TUTOR = 'tutor',
  BOT = 'bot',
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  author: AuthorType;
}

export interface Participant {
  id: string;
  name: string;
  avatarUrl: string;
  isBot: boolean;
  description?: string;
}

export interface Chat {
  id: string;
  participant: Participant;
  messages: Message[];
}
