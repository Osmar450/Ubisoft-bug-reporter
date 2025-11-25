import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonIcon } from '@ionic/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';
import { Activity, CheckCircle, AlertTriangle, Clock, Share2, Mail, MessageCircle } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

const bugData = [
  { name: "AC Mirage", bugs: 45 },
  { name: "Far Cry 7", bugs: 32 },
  { name: "R6 Siege", bugs: 78 },
  { name: "XDefiant", bugs: 25 },
  { name: "Division", bugs: 18 },
];

const severityData = [
  { name: 'Crítico', value: 15 },
  { name: 'Alto', value: 30 },
  { name: 'Medio', value: 45 },
  { name: 'Bajo', value: 10 },
];

const weeklyData = [
  { name: 'Lun', reported: 12, fixed: 10 },
  { name: 'Mar', reported: 19, fixed: 15 },
  { name: 'Mié', reported: 15, fixed: 20 },
  { name: 'Jue', reported: 22, fixed: 18 },
  { name: 'Vie', reported: 30, fixed: 25 },
  { name: 'Sáb', reported: 10, fixed: 12 },
  { name: 'Dom', reported: 5, fixed: 8 },
];

const COLORS = ['#EF4444', '#F97316', '#EAB308', '#22C55E'];

const Dashboard: React.FC = () => {
  const handleShareMail = () => {
    const subject = encodeURIComponent('Resumen diario QA - Ubisoft');
    const body = encodeURIComponent('Adjunto el resumen de bugs del día generado desde Ubisoft QA Tracker.');
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent('Resumen rápido de bugs desde Ubisoft QA Tracker.');
    window.location.href = `https://wa.me/523151150054?text=${text}`;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="--background-ubisoft-dark">
          <IonTitle className="font-bold text-ubisoft-blue">Panel QA</IonTitle>
          <div slot="end" className="mr-4">
            <ThemeToggle />
          </div>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding bg-ubisoft-dark">
        <div className="p-4 space-y-6 text-white max-w-4xl mx-auto pb-20">

          {/* KPIs superiores */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Bugs activos', value: '167', icon: Activity, color: 'text-white', bgColor: 'bg-blue-500/10' },
              { title: 'Resueltos hoy', value: '+24', icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-500/10' },
              { title: 'Críticos', value: '12', icon: AlertTriangle, color: 'text-red-500', bgColor: 'bg-red-500/10' },
              { title: 'Tiempo prom.', value: '4.2h', icon: Clock, color: 'text-sky-400', bgColor: 'bg-sky-500/10' },
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`${stat.bgColor} p-4 rounded-2xl border border-gray-800 relative overflow-hidden shadow-lg`}
              >
                <div className={`absolute -right-3 -top-3 opacity-10 ${stat.color}`}>
                  <stat.icon size={56} />
                </div>
                <p className="text-xs text-gray-400 mb-1">{stat.title}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Acciones rápidas */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ubisoft-card p-5 rounded-2xl border border-gray-800 flex flex-col gap-3"
          >
            <h3 className="text-sm font-semibold text-gray-300 mb-1">Acciones Rápidas</h3>
            <button
              onClick={handleShareMail}
              className="w-full bg-white text-black py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <Mail size={18} />
              Enviar por correo
            </button>
            <button
              onClick={handleShareWhatsApp}
              className="w-full bg-green-500 text-white py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <MessageCircle size={18} />
              WhatsApp QA Lead
            </button>
            <a
              href="/report"
              className="w-full bg-ubisoft-blue text-white py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <Activity size={18} />
              Nuevo reporte
            </a>
          </motion.div>

          {/* Gráfica semanal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ubisoft-card p-4 rounded-2xl border border-gray-800"
          >
            <h2 className="text-base font-semibold mb-2 text-ubisoft-blue flex items-center gap-2">
              <Activity size={18} />
              Actividad semanal
            </h2>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorFixed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="name" stroke="#888" fontSize={11} />
                  <YAxis stroke="#888" fontSize={11} width={28} />
                  <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }} />
                  <Area type="monotone" dataKey="reported" stroke="#EF4444" fillOpacity={1} fill="url(#colorReported)" name="Reportados" />
                  <Area type="monotone" dataKey="fixed" stroke="#22C55E" fillOpacity={1} fill="url(#colorFixed)" name="Corregidos" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Bugs por juego + severidad */}
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-ubisoft-card p-4 rounded-2xl border border-gray-800"
            >
              <h2 className="text-base font-semibold mb-3 text-ubisoft-blue">Bugs por proyecto</h2>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={bugData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                    <XAxis type="number" stroke="#888" fontSize={11} />
                    <YAxis dataKey="name" type="category" width={90} stroke="#888" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                    <Bar dataKey="bugs" fill="#0091F2" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-ubisoft-card p-4 rounded-2xl border border-gray-800"
            >
              <h2 className="text-base font-semibold mb-3 text-ubisoft-blue">Severidad</h2>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${value}`}
                      labelLine={false}
                    >
                      {severityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#444', color: '#fff', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                {severityData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between bg-black/30 rounded-lg p-2 border border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                      <span className="text-xs font-medium text-gray-200">{entry.name}</span>
                    </div>
                    <span className="text-sm font-bold" style={{ color: COLORS[index] }}>{entry.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
