import React from 'react';
import { IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { bug, statsChart, cog, documentText, folderOpen } from 'ionicons/icons';
import Dashboard from '../pages/Dashboard';
import BugReport from '../pages/BugReport';
import DocumentManagement from '../pages/DocumentManagement';
import ProjectManagement from '../pages/ProjectManagement';
import UserSettings from '../pages/UserSettings';

interface MainTabsProps {
  page?: string;
}

const MainTabs: React.FC<MainTabsProps> = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route exact path="/dashboard">
          <Dashboard />
        </Route>
        <Route exact path="/report">
          <BugReport />
        </Route>
        <Route exact path="/documents">
          <DocumentManagement />
        </Route>
        <Route exact path="/projects">
          <ProjectManagement />
        </Route>
        <Route exact path="/settings">
          <UserSettings />
        </Route>
      </IonRouterOutlet>
      <IonTabBar slot="bottom" className="bg-[#1a1a1a] border-t border-gray-800">
        <IonTabButton tab="dashboard" href="/dashboard" className="bg-[#1a1a1a]">
          <IonIcon icon={statsChart} />
          <IonLabel>Estadísticas</IonLabel>
        </IonTabButton>
        <IonTabButton tab="report" href="/report" className="bg-[#1a1a1a]">
          <IonIcon icon={bug} />
          <IonLabel>Reportar</IonLabel>
        </IonTabButton>
        <IonTabButton tab="projects" href="/projects" className="bg-[#1a1a1a]">
          <IonIcon icon={folderOpen} />
          <IonLabel>Proyectos</IonLabel>
        </IonTabButton>
        <IonTabButton tab="documents" href="/documents" className="bg-[#1a1a1a]">
          <IonIcon icon={documentText} />
          <IonLabel>Docs</IonLabel>
        </IonTabButton>
        <IonTabButton tab="settings" href="/settings" className="bg-[#1a1a1a]">
          <IonIcon icon={cog} />
          <IonLabel>Ajustes</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default MainTabs;
