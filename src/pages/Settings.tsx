import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonList, IonIcon, IonButton } from '@ionic/react';
import { moon, logoWhatsapp, logOut, gameController } from 'ionicons/icons';
import { useApp } from '../context/AppContext';
import { useHistory } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

const UserSettings: React.FC = () => {
   const { darkMode, projects, userEmail, logout } = useApp();
   const history = useHistory();

   const handleLogout = () => {
      logout();
      history.replace('/login');
   };

   return (
      <IonPage>
         <IonHeader>
            <IonToolbar className="--background-ubisoft-dark">
               <IonTitle className="font-bold text-ubisoft-blue">Configuración</IonTitle>
            </IonToolbar>
         </IonHeader>
         <IonContent className="ion-padding bg-ubisoft-dark">
            <div className="space-y-6 text-white p-4 max-w-2xl mx-auto">
               {/* User Profile */}
               <div className="bg-ubisoft-card p-6 rounded-2xl border border-gray-800 flex flex-col md:flex-row items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg">
                     {userEmail ? userEmail.substring(0, 2).toUpperCase() : 'G'}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                     <h2 className="text-2xl font-bold">{userEmail || 'Invitado'}</h2>
                     <p className="text-gray-400 text-sm">QA Lead • Ubisoft Entertainment</p>
                  </div>
                  <IonButton fill="outline" color="danger" onClick={handleLogout} className="rounded-xl">
                     <IonIcon icon={logOut} slot="start" /> Cerrar Sesión
                  </IonButton>
               </div>

               {/* Settings List */}
               <div className="bg-ubisoft-card rounded-2xl border border-gray-800 overflow-hidden">
                  <h3 className="text-lg font-bold p-4 border-b border-gray-800">Preferencias</h3>

                  <IonList className="bg-transparent">
                     <IonItem className="--background-transparent text-white border-b border-gray-800">
                        <IonIcon icon={moon} slot="start" className="text-ubisoft-blue" />
                        <IonLabel>
                           <h3 className="font-semibold">Tema de la aplicación</h3>
                           <p className="text-sm text-gray-400">Cambiar entre modo claro y oscuro</p>
                        </IonLabel>
                        <div slot="end">
                           <ThemeToggle />
                        </div>
                     </IonItem>

                     <IonItem
                        button
                        onClick={() => history.push('/projects')}
                        className="--background-transparent text-white"
                     >
                        <IonIcon icon={gameController} slot="start" className="text-ubisoft-blue" />
                        <IonLabel>
                           <h3 className="font-semibold">Gestión de Proyectos</h3>
                           <p className="text-sm text-gray-400">{projects.length} proyectos activos</p>
                        </IonLabel>
                     </IonItem>
                  </IonList>
               </div>

               {/* Support */}
               <div className="bg-ubisoft-card p-5 rounded-2xl border border-gray-800">
                  <h3 className="text-ubisoft-blue font-bold mb-3 flex items-center gap-2">
                     <span className="text-lg">💬</span> Soporte Técnico
                  </h3>
                  <a
                     href="https://wa.me/523151150054"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex items-center gap-3 text-white py-3 px-4 bg-green-600/20 border border-green-600/30 rounded-xl hover:bg-green-600/30 transition-colors"
                  >
                     <IonIcon icon={logoWhatsapp} className="text-green-400 text-2xl" />
                     <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-sm text-gray-400">+52 315 115 0054</p>
                     </div>
                  </a>
               </div>

               {/* About */}
               <div className="p-6 text-center text-gray-500 text-sm bg-ubisoft-card rounded-2xl border border-gray-800">
                  <p className="font-semibold text-gray-300 mb-1">Ubisoft QA Tracker</p>
                  <p className="text-xs">Desarrollado por Osmar Enrique Benites Rivera</p>
                  <p className="text-xs text-gray-600 mt-2">Versión 2.0.0 • 2025</p>
               </div>
            </div>
         </IonContent>
      </IonPage>
   );
};

export default UserSettings;
