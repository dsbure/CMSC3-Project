import { IonAvatar, IonButton, IonIcon } from "@ionic/react";
import { heart, heartOutline, chatboxEllipsesOutline, shareSocial } from "ionicons/icons";
import { useState } from "react";

import { _getQuoteUnquoteRealComments, _getRandomName } from "../../constants";
import type { IComment } from "../../interfaces/IPost";
import { toShortTimeString } from "../../util";
import ShowMore from "../ShowMore";

import { MediaItem } from "./MediaItem";

type PostCardProps = {
  i: number;
  sender: string;
  postContent: string;
  postMedia?: string[];
  created: Date;

  likes: number;
  comments: number; // arraych
  openComments: (comments: IComment[]) => void;
};

const PostCard: React.FC<PostCardProps> = ({
  i,
  sender,
  postContent,
  postMedia,
  created,
  likes,
  comments,
  openComments
}: PostCardProps) => {
  // backend where
  const [liked, setLiked] = useState<boolean>(false);
  const commentsReal = _getQuoteUnquoteRealComments(comments);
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
            onClick={() => {
              setLiked((liked) => !liked);
            }}
          >
            <IonIcon icon={liked ? heart : heartOutline} slot="start" />
            {likes + (liked ? 1 : 0)}
          </IonButton>
          <IonButton fill="clear" className="post-action post-comment" onClick={() => {
            openComments(commentsReal);
          }}>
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

export default PostCard;
