export type ChatMessage = {
  id: string;
  author: string;
  text: string;
  isMine: boolean;
  reaction?: string;
};

export type ChatThread = {
  id: string;
  title: string;
  preview: string;
  unreadCount: number;
};
