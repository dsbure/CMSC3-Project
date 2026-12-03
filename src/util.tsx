import type { IChat } from "./interfaces/IChat";

export function toShortTimeString(date: Date): string {
  return date?.toLocaleDateString('en-US', { hour: 'numeric', minute: 'numeric'});
}


export function getLastChat(chats: IChat[]): IChat {
  return chats.sort((a: IChat, b: IChat) => {
    b.sent = new Date(b.sent);
    a.sent = new Date(a.sent);
    return a.sent.getTime() - b.sent.getTime();
  })[chats.length - 1];
}
