import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Dashboard from './pages/Dashboard';
import BugReport from './pages/BugReport';
import UserSettings from './pages/UserSettings';
import DocumentManagement from './pages/DocumentManagement';
import ProjectManagement from './pages/ProjectManagement';
import Login from './pages/Login';
import { AppProvider, useApp } from './context/AppContext';
import MainTabs from './components/MainTabs';

/* Core CSS */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

setupIonicReact();

const AppRoutes: React.FC = () => {
  const { userEmail } = useApp();

  return (
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/login">
          {userEmail ? <Redirect to="/dashboard" /> : <Login />}
        </Route>

        <Route path="/dashboard">
          {!userEmail ? <Redirect to="/login" /> : <MainTabs page="dashboard" />}
        </Route>
        <Route path="/report">
          {!userEmail ? <Redirect to="/login" /> : <MainTabs page="report" />}
        </Route>
        <Route path="/documents">
          {!userEmail ? <Redirect to="/login" /> : <MainTabs page="documents" />}
        </Route>
        <Route path="/projects">
          {!userEmail ? <Redirect to="/login" /> : <MainTabs page="projects" />}
        </Route>
        <Route path="/settings">
          {!userEmail ? <Redirect to="/login" /> : <MainTabs page="settings" />}
        </Route>

        <Route exact path="/">
          <Redirect to={userEmail ? "/dashboard" : "/login"} />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <IonApp>
      <AppRoutes />
    </IonApp>
  </AppProvider>
);

export default App;
