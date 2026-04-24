import { APP_CONFIG } from '@/constants/resources';
import { ChatMessage, ChatThread } from '@/types/chat';

type JsonPlaceholderComment = {
  id: number;
  name: string;
  body: string;
};

export async function fetchInitialMessages(): Promise<ChatMessage[]> {
  const response = await fetch(
    `${APP_CONFIG.apiBaseUrl}/comments?_limit=${APP_CONFIG.messagesLimit}`
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = (await response.json()) as JsonPlaceholderComment[];

  return data.map((item) => ({
    id: `api-${item.id}`,
    author: item.name,
    text: item.body,
    isMine: false,
  }));
}

export async function fetchChatThreads(): Promise<ChatThread[]> {
  const messages = await fetchInitialMessages();

  return [
    {
      id: '1',
      title: 'Mensajes rapioditos',
      preview: messages[0]?.text ?? 'Hola Mundo',
      unreadCount: 2,
    },
    {
      id: '2',
      title: 'Punky',
      preview: messages[1]?.text ?? 'Hola Mundo',
      unreadCount: 1,
    },
  ];
}
