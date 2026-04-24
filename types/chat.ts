export type ChatMessage = {
  id: string;
  author: string;
  text: string;
  isMine: boolean;
  reaction?: string;
};
