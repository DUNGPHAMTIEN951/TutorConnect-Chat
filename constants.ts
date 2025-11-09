import { Chat, AuthorType } from './types';

export const CHAT_DATA: Chat[] = [
  {
    id: 'ai-consultant',
    participant: {
      id: 'ai-bot-01',
      name: 'AI Consultant',
      avatarUrl: 'https://picsum.photos/seed/ai/100/100',
      isBot: true,
      description: 'Your personal learning guide',
    },
    messages: [
      {
        id: 'msg-ai-1',
        text: 'Hello! I am your AI Consultant. How can I help you today? You can ask me to create a learning roadmap or find a suitable tutor.',
        timestamp: new Date().toISOString(),
        author: AuthorType.BOT,
      },
    ],
  },
  {
    id: 'tutor-1',
    participant: {
      id: 'tutor-jane',
      name: 'Jane Doe',
      avatarUrl: 'https://picsum.photos/seed/jane/100/100',
      isBot: false,
      description: 'Calculus PhD for University level students | 4.9⭐ | Weekends',
    },
    messages: [
      {
        id: 'msg-tutor-1-1',
        text: 'Hi there! I saw you were interested in advanced calculus. Let me know if you have any questions.',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        author: AuthorType.TUTOR,
      },
      {
        id: 'msg-tutor-1-2',
        text: 'Hello! Yes, thank you. I was wondering about Taylor series.',
        timestamp: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
        author: AuthorType.USER,
      }
    ],
  },
  {
    id: 'tutor-2',
    participant: {
      id: 'tutor-john',
      name: 'John Smith',
      avatarUrl: 'https://picsum.photos/seed/john/100/100',
      isBot: false,
      description: 'High School & AP Physics Expert | 4.8⭐ | Evenings',
    },
    messages: [
      {
        id: 'msg-tutor-2-1',
        text: 'Sure, I can help with your physics homework. When are you free?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        author: AuthorType.TUTOR,
      },
    ],
  },
  {
    id: 'tutor-3',
    participant: {
        id: 'tutor-emily',
        name: 'Emily White',
        avatarUrl: 'https://picsum.photos/seed/emily/100/100',
        isBot: false,
        description: 'University level Chemistry Pro | 4.7⭐ | Online',
    },
    messages: [
        {
            id: 'msg-tutor-3-1',
            text: 'Welcome! I specialize in Chemistry. Ready to start our first lesson?',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            author: AuthorType.TUTOR,
        },
    ],
  }
];