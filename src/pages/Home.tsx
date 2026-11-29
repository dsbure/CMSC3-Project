import type { IonModalCustomEvent, OverlayEventDetail } from '@ionic/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonPage,
  useIonRouter,
} from '@ionic/react';
import './Home.css';
import '../theme/page.css';
import { add, arrowForward } from 'ionicons/icons';
import { useEffect, useRef, useState } from 'react';

import AppBar from '../components/AppBar';
import ShowMore from '../components/ShowMore';
import CalItemCard from '../components/calendar/CalItemCard';
import ChatUserCard from '../components/chats/ChatUserCard';
import AnnouncementsModal from '../components/home/AnnouncementsModal';
import CommentsModal from '../components/home/CommentsModal';
import CreatePostModal from '../components/home/CreatePostModal';
import PostCard from '../components/home/PostCard';
import { _onAddPost, ANNOUNCEMENTS, CALITEMS, CHATS, POSTS, UNI_NAME } from '../constants';
import type { IComment, IPost } from '../interfaces/IPost';
import { getLastChat, toShortTimeString } from '../util';

const Home: React.FC = () => {
  const router = useIonRouter();
  const [posts, setPosts] = useState<IPost[]>(POSTS);
  const postModal = useRef<HTMLIonModalElement>(null);
  const announcementsModal = useRef<HTMLIonModalElement>(null);
  const commentsModal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonTextareaElement>(null);
  const media = useRef<HTMLInputElement>(null);
  const latestAnnouncement = ANNOUNCEMENTS.sort((a, b) => b.date.getTime() - a.date.getTime())[0];
  const [comments, setComments] = useState<IComment[]>([]);
  const [commentsOpen, setCommentsOpen] = useState<boolean>(false);
  const openComments = (comments: IComment[]) => {
    setCommentsOpen((open) => !open);
    setComments((_comments) => comments);
  };

  const [_force, setForce] = useState(0);
  const _forceRender = () => setForce((_forceRender) => _forceRender + 1);

  useEffect(() => {
    const unsub = _onAddPost(() => {
      setPosts(POSTS);
      _forceRender();
    });
    return () => unsub();
  }, []);

  return (
    <IonPage>
      <AppBar uniName={UNI_NAME} tab="Home" />
      <IonContent fullscreen>
        <div id="content" className="home">
          <IonCard>
            <IonCard id="announcements-card">
              <IonCardHeader>
                <IonCardTitle>Latest Announcements</IonCardTitle>
                <IonCardSubtitle>
                  {'From ' + latestAnnouncement.from + ' | ' + toShortTimeString(latestAnnouncement.date)}
                </IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent id="latest-announcements">
                <ShowMore text={latestAnnouncement.text} />
                <IonButton id="view-announcements">
                  <IonIcon slot="end" icon={arrowForward} />
                  View Announcements
                </IonButton>
              </IonCardContent>
            </IonCard>
            <IonCard id="feed-card">
              <IonCardHeader>
                <IonCardTitle>Campus Discussions</IonCardTitle>
              </IonCardHeader>
              <IonCardContent id="post-feed">
                <IonButton id="create-post">
                  <IonIcon slot="end" icon={add} />
                  Create Post
                </IonButton>
                {posts
                  .sort((a, b) => b.created.getTime() - a.created.getTime())
                  .map((q, i) => {
                    return (
                      <PostCard
                        i={i}
                        key={i}
                        sender={q.sender}
                        postContent={q.postContent}
                        created={q.created}
                        postMedia={q.postMedia ?? undefined}
                        likes={q.likes}
                        comments={q.comments}
                        openComments={openComments}
                      />
                    );
                  })}
              </IonCardContent>
            </IonCard>
          </IonCard>
          <IonCard id="side-card">
            <IonCard id="chat-summ">
              <IonCardHeader>
                <IonCardTitle>Chats</IonCardTitle>
              </IonCardHeader>
              <IonCardContent id="chat-summ-content">
                {Object.entries(CHATS)
                  .sort((a, b) => {
                    return getLastChat(b[1]).sent.getTime() - getLastChat(a[1]).sent.getTime();
                  })
                  .map((q, i) => {
                    if (i !== 0) return;
                    return (
                      <ChatUserCard
                        key={i}
                        chatName={q[0]}
                        lastChat={getLastChat(q[1]).chatText}
                        sent={getLastChat(q[1]).sent}
                        onClick={() => {
                          router.push('/chats?chat=' + encodeURIComponent(q[0]), 'forward');
                        }}
                        isActive={false}
                      />
                    );
                  })}
                <IonButton id="view-chats" routerLink="/chats" routerDirection="forward">
                  <IonIcon slot="end" icon={arrowForward} />
                  View Chats
                </IonButton>
              </IonCardContent>
            </IonCard>
            <IonCard id="cal-summ">
              <IonCardHeader>
                <IonCardTitle>Upcoming Events</IonCardTitle>
              </IonCardHeader>
              <IonCardContent id="cal-summ-content">
                {CALITEMS.sort((a, b) => b.date.getTime() - a.date.getTime()).map((q, i) => {
                  if (i >= 2) return;
                  return (
                    <CalItemCard
                      key={i}
                      itemName={q.name}
                      sent={q.date}
                      onClick={(_itemName: string): void => {
                        router.push('/calendar?item=' + encodeURIComponent(q.name), 'forward');
                      }}
                      details={q.details}
                      tags={q.tags}
                      from={q.from ?? ''}
                      className={''}
                    />
                  );
                })}
                <IonButton id="view-calendar" routerLink="/calendar" routerDirection="forward">
                  <IonIcon slot="end" icon={arrowForward} />
                  View Calendar
                </IonButton>
              </IonCardContent>
            </IonCard>
          </IonCard>
        </div>
        <CreatePostModal
          ref={postModal}
          trigger={'create-post'}
          input={input}
          media={media}
          onDismiss={(_e: IonModalCustomEvent<OverlayEventDetail>): void => {}}
        />
        <AnnouncementsModal ref={announcementsModal} trigger={'view-announcements'} onDismiss={(_e: any): void => {}} />
        <CommentsModal
          comments={comments}
          ref={commentsModal}
          isOpen={commentsOpen}
          onDismiss={(_e: any): void => {
            setCommentsOpen((_open) => false);
          }}
        />
      </IonContent>
    </IonPage>
  );
};
export default Home;
