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
  IonCardHeader,
  IonCardTitle,
} from '@ionic/react';
import { close } from 'ionicons/icons';
import { type Ref } from 'react';

import { ANNOUNCEMENTS } from '../../constants';
import { toShortTimeString } from '../../util';
import ShowMore from '../ShowMore';

import { MediaItem } from './MediaItem';

type AnnouncementsModalProps = {
  ref: Ref<HTMLIonModalElement>;
  trigger: string;
  onDismiss: (e: any) => void;
};

const AnnouncementsModal: React.FC<AnnouncementsModalProps> = ({ ref, trigger, onDismiss }) => {
  const sortedAnnouncements = ANNOUNCEMENTS.sort((a, b) => b.date.getTime() - a.date.getTime());
  return (
    <IonModal id="announcements-modal" ref={ref} trigger={trigger} onWillDismiss={(event) => onDismiss(event)}>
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
          <IonTitle>Announcements</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {
          sortedAnnouncements.map((q, i) => {
            return <IonCard key={i} className="announcement-card">
              <IonCardHeader>
                <IonCardTitle>{'From ' + q.from + ' | ' + toShortTimeString(q.date)}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent className="announcement-content">
                <ShowMore text={q.text} />
                <div className="media-preview">
                  {q.media?.map((q, i) => {
                    return (
                      <MediaItem
                        key={i}
                        media={q}
                        isRemovable={false}
                      />
                    );
                  })}
                </div>
              </IonCardContent>
            </IonCard>
          })
        }
      </IonContent>
    </IonModal>
  );
};

export default AnnouncementsModal;
