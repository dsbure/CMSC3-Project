import { IonToolbar, IonTitle, IonHeader } from '@ionic/react';

import './AppBar.css';
import { UNI_LOGO } from '../constants';
import logo from '../assets/socollegemed-logo.png';

interface BarProps {
  uniName: string;
  tab: string;
}

const AppBar: React.FC<BarProps> = ({ uniName, tab }) => {
  return (
    <IonHeader>
      <IonToolbar>
        <img src={UNI_LOGO} alt={uniName} className="uni-logo"/>
        <div id="title-bar">
          <IonTitle size="large">{uniName}</IonTitle>
          <IonTitle size="small">{tab}</IonTitle>
        </div>
        <IonTitle id="name">
          <img src={logo} alt="SoCollegeMed" className="site-logo" />
        </IonTitle>
      </IonToolbar>
    </IonHeader>
  );
};

export default AppBar;