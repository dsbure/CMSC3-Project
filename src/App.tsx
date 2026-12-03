import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
// import { calendar, chatbubbles, briefcase, home } from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';
import './main.css';

import { USER } from './constants';
import iconHome from './assets/icon-home.png';
import iconCalendar from './assets/icon-calendar.png';
import iconChats from './assets/icon-chats.png';
import iconResources from './assets/icon-resources.png';
import iconSchool from './assets/icon-school.png';
import Account from './pages/Account';
import Calendar from './pages/Calendar';
import Chats from './pages/Chats';
import Home from './pages/Home';
import Resources from './pages/Resources';

setupIonicReact({
  mode: 'md',
});

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonTabBar slot="bottom" id="tab-bar">
          <IonTabButton tab="home-logo" href="/">
            <img className="tab-icon" src={iconSchool} alt="" />
          </IonTabButton>
          <IonTabButton tab="spacer" disabled={true} href="/">
          </IonTabButton>
          <IonTabButton tab="home" href="/home">
            <img className="tab-icon" src={iconHome} alt="" />
            <IonLabel>Home</IonLabel>
          </IonTabButton>
          <IonTabButton tab="calendar" href="/calendar">
            <img className="tab-icon" src={iconCalendar} alt="" />
            <IonLabel>Calendar</IonLabel>
          </IonTabButton>
          <IonTabButton tab="chats" href="/chats">
            <img className="tab-icon" src={iconChats} alt="" />
            <IonLabel>Chats</IonLabel>
          </IonTabButton>
          <IonTabButton tab="resources" href="/resources">
            <img className="tab-icon" src={iconResources} alt="" />
            <IonLabel>Resources</IonLabel>
          </IonTabButton>
          <IonTabButton tab="spacer" disabled={true} href="/">
          </IonTabButton>
          <IonTabButton tab="account" href="/account">
            <IonIcon id="account-icon">
              <img src={USER.pfpURL} />
            </IonIcon>
            <IonLabel>Account</IonLabel>
          </IonTabButton>
        </IonTabBar>
        <IonRouterOutlet>
          <Route path="/home" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/chats" element={<Chats />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/account" element={<Account />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </IonRouterOutlet>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
