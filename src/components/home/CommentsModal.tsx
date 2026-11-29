import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonAvatar,
  IonTextarea,
} from '@ionic/react';
import { add, close } from 'ionicons/icons';
import { useEffect, useRef, useState, type Ref } from 'react';

import { USER } from '../../constants';
import type { IComment } from '../../interfaces/IPost';
import { toShortTimeString } from '../../util';
import ShowMore from '../ShowMore';

type CommentsModalProps = {
  comments: IComment[];
  ref: Ref<HTMLIonModalElement>;
  isOpen: boolean;
  onDismiss: (e: any) => void;
};

const CommentsModal: React.FC<CommentsModalProps> = ({ comments, ref, isOpen, onDismiss }) => {
  const [addedComments, setAddedComments] = useState<IComment[]>([]);
  const inputRef = useRef<HTMLIonTextareaElement>(null);
  const sortedComments = comments.sort((a, b) => b.created.getTime() - a.created.getTime());
  const [_force, setForce] = useState(0);
  const _forceRender = () => setForce((_forceRender) => _forceRender + 1);
  useEffect(() => {
    return () => setAddedComments((_e) => []);
  }, [comments]);
  return (
    <IonModal id="comments-modal" ref={ref} isOpen={isOpen} onWillDismiss={(event) => onDismiss(event)}>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton
              onClick={() => {
                // @ts-expect-error ref
                ref.current?.dismiss();
              }}
            >
              <IonIcon slot="icon-only" icon={close} />
            </IonButton>
          </IonButtons>
          <IonTitle>Comments</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div id="create-comment" className="ion-padding">
          <IonButton
            id="add-comment"
            onClick={() => {
              if (!inputRef?.current) return;
              if (!inputRef?.current?.value?.trim()) return;
              setAddedComments((addedComments) => {
                addedComments.push({
                  sender: USER.name,
                  text: inputRef.current?.value ?? '',
                  created: new Date(),
                });
                return addedComments;
              });
              _forceRender();
              inputRef.current.value = '';
            }}
          >
            <IonIcon slot="end" icon={add} />
            Add Comment
          </IonButton>
          <IonTextarea ref={inputRef} placeholder="Aa" />
        </div>
        {addedComments.filter(e => e.text !== '').reverse().map((q, i) => {
          return (
            <IonCard key={i} className="comment-card">
              <IonCardContent className="comment-content">
                <ShowMore text={q.text} />
                <div className="post-info-container">
                  <IonAvatar className="account-icon">
                    <img
                      src={
                        'https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&rotate=-15&scale=0.7&seed=' +
                        encodeURIComponent(q.sender)
                      }
                    />
                  </IonAvatar>
                  <div className="post-info">
                    <p>{'from ' + q.sender}</p>
                    <p>{toShortTimeString(q.created)}</p>
                  </div>
                </div>
              </IonCardContent>
            </IonCard>
          );
        })}
        {sortedComments.map((q, i) => {
          return (
            <IonCard key={i} className="comment-card">
              <IonCardContent className="comment-content">
                <ShowMore text={q.text} />
                <div className="post-info-container">
                  <IonAvatar className="account-icon">
                    <img
                      src={
                        'https://api.dicebear.com/10.x/pixelbot/svg?tags=animation&rotate=-15&scale=0.7&seed=' +
                        encodeURIComponent(q.sender)
                      }
                    />
                  </IonAvatar>
                  <div className="post-info">
                    <p>{'from ' + q.sender}</p>
                    <p>{toShortTimeString(q.created)}</p>
                  </div>
                </div>
              </IonCardContent>
            </IonCard>
          );
        })}
      </IonContent>
    </IonModal>
  );
};

export default CommentsModal;
