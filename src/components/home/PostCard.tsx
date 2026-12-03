import { IonAlert, IonAvatar, IonButton, IonIcon, useIonToast } from '@ionic/react';
import { heart, heartOutline, chatboxEllipsesOutline, shareSocial, trash, warning } from 'ionicons/icons';
import { useEffect, useState } from 'react';

import {
  _getFile,
  _getQuoteUnquoteRealComments,
  _getRandomName,
  _removePost,
  _togglePostLike,
  log,
  USER,
} from '../../constants';
import type { IPost } from '../../interfaces/IPost';
import { toShortTimeString } from '../../util';
import ShowMore from '../ShowMore';

import { MediaItem } from './MediaItem';

type PostCardProps = {
  post: IPost;
  openComments: (post: IPost) => void;
};

const PostCard: React.FC<PostCardProps> = ({ post, openComments }: PostCardProps) => {
  const [toast] = useIonToast();
  const [isDeleting, setDeleting] = useState<boolean>(false);
  const [media, setMedia] = useState<string[]>([]);
  const isSender = post.sender === USER.name;

  useEffect(() => {
    (async () => {
      const urls: string[] = await Promise.all(
        (post.postMedia ?? []).map(async (q, _i) => {
          log(q);
          // const file = await navigator.storage
          //   .getDirectory()
          //   .then((e) => e.getFileHandle(q))
          //   .then((e) => e.getFile());
          // const fileURL = URL.createObjectURL(file);
          return URL.createObjectURL(await _getFile(q));
        }),
      );
      setMedia((_media) => urls);
    })();
  }, [post]);
  return (
    <div className="postcard">
      <div className="post-content">
        <ShowMore text={post.postContent} />
      </div>
      {post.postMedia ? (
        <div className="media-preview">
          {media.map((q, i) => {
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
                encodeURIComponent(post.sender)
              }
            />
          </IonAvatar>
          <div className="post-info">
            <p>{'from ' + post.sender}</p>
            <p>{toShortTimeString(new Date(post.created))}</p>
          </div>
        </div>
        <div className={'post-actions' + (isSender ? ' sender' : '')}>
          <IonButton
            fill="clear"
            className={'post-action post-likes' + (post.isLiked ? ' liked' : '')}
            onClick={() => {
              _togglePostLike(post);
            }}
          >
            <IonIcon icon={post.isLiked ? heart : heartOutline} slot="start" />
            {post.likes}
          </IonButton>
          <IonButton
            fill="clear"
            className="post-action post-comment"
            onClick={() => {
              openComments(post);
            }}
          >
            <IonIcon icon={chatboxEllipsesOutline} slot="start" />
            {post.comments.length}
          </IonButton>
          <IonButton
            fill="clear"
            className="post-action post-share"
            onClick={() => {
              if (navigator.canShare && navigator.canShare({ url: '#' + post.id })) {
                navigator.share({ url: '#' + post.id });
              } else {
                try {
                  navigator.clipboard.writeText(document.URL + '#' + post.id);
                  toast({
                    message: 'Copied link to post to clipboard',
                    duration: 1500,
                    position: 'bottom',
                  });
                } catch (error) {
                  toast({
                    message: 'An error occured while sharing',
                    duration: 1500,
                    position: 'bottom',
                  });
                  console.error(error);
                }
              }
            }}
          >
            <IonIcon icon={shareSocial} slot="start" />
            Share
          </IonButton>
          {isSender ? (
            <IonButton fill="clear" id={'post-delete-' + post.id} className="post-action post-delete">
              <IonIcon icon={trash} slot="icon-only" />
            </IonButton>
          ) : (
            <IonButton fill="clear" id={'post-delete-' + post.id} className="post-action post-report">
              <IonIcon icon={warning} slot="icon-only" />
            </IonButton>
          )}
        </div>
      </div>
      {isSender ? (
        <IonAlert
          trigger={'post-delete-' + post.id}
          header={'Are you sure you want to delete this post?'}
          message={isDeleting ? 'Deleting post...' : 'This action cannot be undone.'}
          buttons={[
            {
              text: 'Delete',
              role: 'delete',
              handler: async () => {
                setDeleting((_d) => true);
                await _removePost(post);
                setDeleting((_d) => false);
                toast({
                  message: 'Post deleted!',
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
        ></IonAlert>
      ) : (
        <IonAlert
          trigger={'post-delete-' + post.id}
          header={'Report post?'}
          buttons={[
            {
              text: 'Report',
              role: 'report',
              handler: async () => {
                // setDeleting((_d) => true);
                // await _removePost(post);
                // setDeleting((_d) => false);
                toast({
                  message: 'Reported post to moderators...',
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
        ></IonAlert>
      )}
    </div>
  );
};

export default PostCard;
