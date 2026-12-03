import {
  IonCard,
  IonCardContent,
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
import { _onAddPost, POSTS, UNI_LOGO, UNI_NAME, USER } from '../constants';
import logo from '../assets/socollegemed-logo.png';
import signature from '../assets/signature.png';
import Lanyard from '../components/Lanyard';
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
  const [flipped, setFlipped] = useState<boolean>(false);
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
                  .sort((a, b) => b.created.getTime() - a.created.getTime())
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
              <div className="id-hang">
              <Lanyard />
              <div
                className="id-scene"
                role="button"
                tabIndex={0}
                aria-label="Student ID card, tap to flip"
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
              >
                <div className={`id-flip${flipped ? ' is-flipped' : ''}`}>
                  {/* FRONT */}
                  <div className="id-face id-front">
                    <div className="id-top">
                      <img src={UNI_LOGO} alt="" className="id-school-logo" />
                      <div className="id-school">
                        <span className="id-school-name">{USER.uni}</span>
                        <span className="id-label">STUDENT IDENTIFICATION</span>
                      </div>
                    </div>
                    <div className="id-main">
                      <div className="id-photo">
                        <img src={USER.bannerURL} alt="ID photo" id="account-profile" />
                      </div>
                      <h2 className="id-name">{USER.name}</h2>
                      <span className="id-value">{USER.program}</span>
                      <span className="id-value id-value-sub">
                        {'BSBio pero ang naenrollan kay bsds </3'}
                        <br />
                        he/him
                      </span>
                    </div>
                    <div className="id-bottom">
                      <span className="id-verified">&#10004; Verified on SoCollegeMed</span>
                      <div className="id-barcode" />
                    </div>
                  </div>
                  {/* BACK */}
                  <div className="id-face id-back">
                    <div className="id-stripe" />
                    <div className="id-back-body">
                      <img src={logo} alt="SoCollegeMed" className="id-back-logo" />
                      <h3 className="id-back-title">Verified Student Member</h3>
                      <p className="id-back-text">
                        This card confirms that the holder is a verified college student on
                        SoCollegeMed, the community for students and alumni.
                      </p>
                      <div className="id-sign-wrap">
                        <img src={signature} alt="Signature" className="id-signature" />
                        <div className="id-sign">AUTHORIZED MEMBER</div>
                      </div>
                    </div>
                    <div className="id-bottom">
                      <div className="id-barcode" />
                    </div>
                  </div>
                </div>
              </div>
              </div>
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
