import { IonButton, IonCardContent, IonCardHeader, IonCardTitle, IonIcon, IonInput } from '@ionic/react';
import './ChatScreen.css';
import { arrowBack, send, trash } from 'ionicons/icons';
import { useEffect, useRef, useState } from 'react';

import { _addChat, _removeChat } from '../../constants';
import type { IChat } from '../../interfaces/IChat';
import { toShortTimeString } from '../../util';

type ChatScreenProps = {
  chatName: string;
  chats: IChat[];
  back: () => void;
};
type ChatBubbleProps = {
  id: string;
  chatText: string;
  isSender: boolean;
  sent: Date;
  sending: boolean;
};

const ChatBubble: React.FC<ChatBubbleProps> = ({ id, chatText, isSender, sent, sending }: ChatBubbleProps) => {
  return (
    <div className={'chat-bubble' + (isSender ? ' sender' : '') + (sending ? ' sending' : '')}>
      {isSender ? (
        <IonButton size="small" shape="round" fill="clear" color="dark" onClick={async () => {
          await _removeChat(id);
        }}>
          <IonIcon icon={trash} slot="icon-only" />
        </IonButton>
      ) : null}
      <div>
        <div className="chat-content">{chatText}</div>
        <div className="chat-sent">{toShortTimeString(sent)}</div>
      </div>
    </div>
  );
};

const ChatScreen: React.FC<ChatScreenProps> = ({ chatName, chats, back }: ChatScreenProps) => {
  const [isSending, setSending] = useState<boolean>(false);
  const [currentChat, setCurrentChat] = useState<boolean>(false);
  const sortedChats: IChat[] = chats?.sort((a, b) => {
    b.sent = new Date(b.sent);
    a.sent = new Date(a.sent);
    return a.sent.getTime() - b.sent.getTime();
  });
  const inputRef = useRef<HTMLIonInputElement | null>(null);
  const botRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    botRef.current?.scrollIntoView({ block: 'start' });
  }, [chats, currentChat]);
  const submitChat = (): void => {
    inputRef.current?.getInputElement().then(async (e) => {
      if (!e.value.trim()) return;
      setSending((_s) => true);
      await _addChat(e.value, chatName);
      setSending((_s) => false);
      setCurrentChat((_currentChat: boolean) => !_currentChat);
      e.value = '';
    });
  };
  return (
    <div className="chat-screen">
      {sortedChats == null ? null : (
        <IonCardHeader>
          <IonButton onClick={back} shape="round" fill="clear" color="dark">
            <IonIcon icon={arrowBack} slot="icon-only" />
          </IonButton>
          <IonCardTitle>{chatName}</IonCardTitle>
        </IonCardHeader>
      )}
      <IonCardContent className="chat-scroll">
        {sortedChats?.map((q, i) => {
          return <ChatBubble key={i} id={q.id} chatText={q.chatText} isSender={q.isSender} sent={q.sent} sending={false} />;
        })}
        {isSending ? <ChatBubble chatText="Sending..." id={""} isSender={true} sent={new Date()} sending={true} /> : null}
        <div ref={botRef}></div>
        {sortedChats == null ? (
          <h1>Click on a chat to continue.</h1>
        ) : (
          <div className="chat-input">
            <IonInput
              onKeyUp={(e) => {
                if (e.key === 'Enter') submitChat();
              }}
              placeholder="Aa"
              ref={inputRef}
            />
            <IonButton size="small" shape="round" onClick={submitChat}>
              <IonIcon icon={send} slot="icon-only" />
            </IonButton>
          </div>
        )}
      </IonCardContent>
    </div>
  );
};

export default ChatScreen;
