import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonPage,
  IonTitle,
} from '@ionic/react';
import './Account.css';
import '../theme/page.css';
import { useState, useEffect, useRef } from 'react';

import AppBar from '../components/AppBar';
import CommentsModal from '../components/home/CommentsModal';
import PostCard from '../components/home/PostCard';
import { _onAddPost, POSTS, UNI_NAME, USER } from '../constants';
import type { IPost } from '../interfaces/IPost';

const Account: React.FC = () => {
  const [posts, setPosts] = useState<IPost[]>(POSTS);
  const commentsModal = useRef<HTMLIonModalElement>(null);
  const [post, setPost] = useState<IPost>(POSTS[0]);
  const [commentsOpen, setCommentsOpen] = useState<boolean>(false);
  const openComments = (post: IPost) => {
    setCommentsOpen((open) => !open);
    setPost((_post) => post);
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
      <AppBar uniName={UNI_NAME} tab="Account" />
      <IonContent fullscreen>
        <div id="content" className="account">
          <IonCard id="side-card">
            <IonCard id="account-posts">
              <IonTitle className="ion-padding-top">Your Posts</IonTitle>
              <IonCardContent>
                {posts
                  .filter((e) => e.sender === USER.name)
                  .sort((a, b) => {
                    // this is absurd
                    b.created = new Date(b.created);
                    a.created = new Date(a.created);
                    return (b.created as Date).getTime() - (a.created as Date).getTime();
                  })
                  .map((q, _i) => {
                    return (
                      <PostCard
                        key={q.id}
                        post={q}
                        openComments={openComments}
                      />
                    );
                  })}
              </IonCardContent>
            </IonCard>
          </IonCard>
          <IonCard>
            <IonCard id="account-card">
              <img src={USER.bannerURL} alt="Banner" id="account-banner" />
              <IonCardHeader>
                <img src={USER.pfpURL} alt="Profile Picture" id="account-profile" />
                <div>
                  <IonCardTitle>{USER.name}</IonCardTitle>
                  <span>
                    <IonChip>{USER.uni}</IonChip>
                    <IonChip>{USER.program}</IonChip>
                  </span>
                </div>
              </IonCardHeader>
              <IonCardContent>
                {USER.desc.split('\n').map((q, i) => (
                  <p key={i}>{q}</p>
                ))}
              </IonCardContent>
            </IonCard>
          </IonCard>
        </div>
        <CommentsModal
          post={post}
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

export default Account;
