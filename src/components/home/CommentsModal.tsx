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
  IonAlert,
  useIonToast,
} from '@ionic/react';
import { add, close, trash, warning } from 'ionicons/icons';
import { useEffect, useRef, useState, type Ref } from 'react';

import { _addCommentOnPost, _onAddPost, _removeComment, USER } from '../../constants';
import type { IPost } from '../../interfaces/IPost';
import { toShortTimeString } from '../../util';
import ShowMore from '../ShowMore';

type CommentsModalProps = {
  post: IPost;
  ref: Ref<HTMLIonModalElement>;
  isOpen: boolean;
  onDismiss: (e: any) => void;
};

const CommentsModal: React.FC<CommentsModalProps> = ({ post, ref, isOpen, onDismiss }) => {
  const [toast] = useIonToast();
  const comments = post.comments;
  const inputRef = useRef<HTMLIonTextareaElement>(null);
  const [comment, setComment] = useState<Date>(new Date());
  const [isDeleting, setDeleting] = useState<boolean>(false);
  const [dOpen, setDOpen] = useState<boolean>(false);
  const [rOpen, setROpen] = useState<boolean>(false);

  const removeComment = async () => {
    await _removeComment(post, comment);
  };

  const sortedComments = comments.sort((a, b) => {
    // this is absurd
    b.created = new Date(b.created);
    a.created = new Date(a.created);
    return (b.created as Date).getTime() - (a.created as Date).getTime();
  });
  const [_force, setForce] = useState(0);
  const _forceRender = () => setForce((_forceRender) => _forceRender + 1);
  useEffect(() => {
    const unsub = _onAddPost(() => {
      _forceRender();
    });
    return () => unsub();
  }, []);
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
              _addCommentOnPost(post, {
                sender: USER.name,
                text: inputRef.current.value,
                created: new Date(),
              });
              inputRef.current.value = '';
            }}
          >
            <IonIcon slot="end" icon={add} />
            Add Comment
          </IonButton>
          <IonTextarea ref={inputRef} placeholder="Aa" />
        </div>
        {sortedComments.map((q, i) => {
          return (
            <IonCard key={i} className="comment-card">
              <IonCardContent className="comment-content">
                <ShowMore text={q.text} />
                <div className="post-info-container">
                  <div className="ion-display-flex ion-align-items-center">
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
                      <p>{toShortTimeString(new Date(q.created))}</p>
                    </div>
                  </div>
                  {q.sender === USER.name ? (
                    <IonButton
                      onClick={() => {
                        setDOpen((_c) => true);
                        setComment((_c) => q.created);
                      }}
                      fill="clear"
                      id={'c-delete-' + post.id}
                      className="post-action post-delete"
                    >
                      <IonIcon icon={trash} slot="icon-only" />
                    </IonButton>
                  ) : (
                    <IonButton
                      onClick={() => {
                        setROpen((_c) => true);
                        setComment((_c) => q.created);
                      }}
                      fill="clear"
                      id={'c-report-' + post.id}
                      className="post-action post-report"
                    >
                      <IonIcon icon={warning} slot="icon-only" />
                    </IonButton>
                  )}
                </div>
              </IonCardContent>
            </IonCard>
          );
        })}
      </IonContent>
      <IonAlert
        isOpen={dOpen}
        header={'Are you sure you want to delete this comment?'}
        message={isDeleting ? 'Deleting comment...' : 'This action cannot be undone.'}
        buttons={[
          {
            text: 'Delete',
            role: 'delete',
            handler: async () => {
              setDeleting((_d) => true);
              await removeComment();
              setDeleting((_d) => false);
              toast({
                message: 'Comment deleted!',
                duration: 1500,
                position: 'bottom',
              });
            },
          },
          {
            text: 'Cancel',
            role: 'cancel',
          },
        ]}
        onWillDismiss={() => {
          setDOpen((_c) => false);
        }}
      ></IonAlert>
      <IonAlert
        isOpen={rOpen}
        header={'Report comment?'}
        buttons={[
          {
            text: 'Report',
            role: 'report',
            handler: async () => {
              // setDeleting((_d) => true);
              // await _removePost(post);
              // setDeleting((_d) => false);
              toast({
                message: 'Reported comment to moderators...',
                duration: 1500,
                position: 'bottom',
              });
            },
          },
          {
            text: 'Cancel',
            role: 'cancel',
          },
        ]}
        inputs={[
          {
            type: 'textarea',
            placeholder: '(Recommended) Report reason...',
          },
        ]}
        onWillDismiss={() => {
          setROpen((_c) => false);
        }}
      ></IonAlert>
    </IonModal>
  );
};

export default CommentsModal;
