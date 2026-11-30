import { IonAvatar, IonButton, IonIcon, useIonToast } from '@ionic/react';
import { heart, heartOutline, chatboxEllipsesOutline, shareSocial } from 'ionicons/icons';

import { _getQuoteUnquoteRealComments, _getRandomName, _togglePostLike } from '../../constants';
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
  return (
    <div className="postcard">
      <div className="post-content">
        <ShowMore text={post.postContent} />
      </div>
      {post.postMedia ? (
        <div className="media-preview">
          {post.postMedia.map((q, i) => {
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
            <p>{toShortTimeString(post.created)}</p>
          </div>
        </div>
        <div className="post-actions">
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
        </div>
      </div>
    </div>
  );
};

export default PostCard;
