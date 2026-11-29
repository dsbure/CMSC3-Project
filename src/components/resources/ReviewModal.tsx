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
} from '@ionic/react';
import { close } from 'ionicons/icons';
import { type Ref } from 'react';

import type { IProfData } from '../../interfaces/ICourseData';
import ShowMore from '../ShowMore';


type ReviewModalProps = {
  ref: Ref<HTMLIonModalElement>;
  profData: IProfData | null;
  isOpen: boolean;
  onDismiss: (e: any) => void;
};

const ReviewModal: React.FC<ReviewModalProps> = ({ ref, profData, isOpen, onDismiss }) => {
  return (
    <IonModal id="review-modal" ref={ref} onWillDismiss={(event) => onDismiss(event)} isOpen={isOpen}>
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
          <IonTitle>
            {"Reviews for " + profData?.profName}
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {
          profData?.reviews.map((q, i) => {
            return <IonCard key={i} className="review-card">
              <IonCardContent className="review-content">
                <ShowMore text={q} />
              </IonCardContent>
            </IonCard>
          })
        }
      </IonContent>
    </IonModal>
  );
};

export default ReviewModal;
