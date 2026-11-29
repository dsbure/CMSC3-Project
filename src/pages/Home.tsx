import type { IonModalCustomEvent, OverlayEventDetail } from '@ionic/core';
import {
  IonAvatar,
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
import { add, arrowForward, chatboxEllipsesOutline, heart, heartOutline, shareSocial } from 'ionicons/icons';
import { useEffect, useRef, useState } from 'react';

import AppBar from '../components/AppBar';
import ShowMore from '../components/ShowMore';
import CalItemCard from '../components/calendar/CalItemCard';
import ChatUserCard from '../components/chats/ChatUserCard';
import AnnouncementsModal from '../components/home/AnnouncementsModal';
import CreatePostModal from '../components/home/CreatePostModal';
import { MediaItem } from '../components/home/MediaItem';
import { _onAddPost, ANNOUNCEMENTS, CALITEMS, CHATS, POSTS, UNI_NAME } from '../constants';
import type { IPost } from '../interfaces/IPost';
import { getLastChat, toShortTimeString } from '../util';

type PostCardProps = {
  i: number;
  sender: string;
  postContent: string;
  postMedia?: string[];
  created: Date;

  likes: number;
  comments: number; // arraych
};

const PostCard: React.FC<PostCardProps> = ({
  i,
  sender,
  postContent,
  postMedia,
  created,
  likes,
  comments,
}: PostCardProps) => {
  // backend where
  const [liked, setLiked] = useState<boolean>(false);
  return (
    <div className="postcard">
      <div className="post-content">
        <ShowMore text={postContent} />
      </div>
      {postMedia ? (
        <div className="media-preview">
          {postMedia.map((q, i) => {
            return <MediaItem key={i} media={q} isRemovable={false} />;
          })}
        </div>
      ) : null}
      <div className="post-footer">
        <div className="post-info-container">
          <IonAvatar className="account-icon">
            <img
              src={
                'https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&rotate=-15&scale=0.7&seed=' +
                encodeURIComponent(sender)
              }
            />
          </IonAvatar>
          <div className="post-info">
            <p>{'from ' + sender}</p>
            <p>{toShortTimeString(created)}</p>
          </div>
        </div>
        <div className="post-actions">
          <IonButton
            fill="clear"
            className={'post-action post-likes' + (liked ? ' liked' : '')}
            onClick={() => setLiked((liked) => !liked)}
          >
            <IonIcon icon={liked ? heart : heartOutline} slot="start" />
            {likes + (liked ? 1 : 0)}
          </IonButton>
          <IonButton fill="clear" className="post-action post-comment">
            <IonIcon icon={chatboxEllipsesOutline} slot="start" />
            {comments}
          </IonButton>
          <IonButton
            fill="clear"
            className="post-action post-share"
            onClick={() => {
              navigator.share({ url: '#' + i});
            }}
          >
            <IonIcon icon={shareSocial} slot="start" />
            Share
          </IonButton>
        </div>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const router = useIonRouter();
  const [posts, setPosts] = useState<IPost[]>(POSTS);
  const [_force, setForce] = useState(0);
  const postModal = useRef<HTMLIonModalElement>(null);
  const announcementsModal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonTextareaElement>(null);
  const media = useRef<HTMLInputElement>(null);
  const latestAnnouncement = ANNOUNCEMENTS.sort((a, b) => b.date.getTime() - a.date.getTime())[0];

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
        <AnnouncementsModal
          ref={announcementsModal}
          trigger={'view-announcements'}
          onDismiss={function (_e: any): void {}}
        />
      </IonContent>
    </IonPage>
  );
};
export default Home;
