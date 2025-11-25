import React, { useState, useRef } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonToast, IonLoading } from '@ionic/react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Capacitor } from '@capacitor/core';
import { Camera, Monitor, FileText, AlertTriangle, ListChecks, Download } from 'lucide-react';
import { generateBugReportPDF } from '../utils/pdfGenerator';

const BugReport: React.FC = () => {
  const { projects } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState('');
  const [expected, setExpected] = useState('');
  const [platform, setPlatform] = useState('pc');
  const [build, setBuild] = useState('');
  const [repro, setRepro] = useState('siempre');
  const [project, setProject] = useState(projects[0]?.id || '');
  const [severity, setSeverity] = useState('medium');
  const [isRecording, setIsRecording] = useState(false);
  const [mediaBlobUrl, setMediaBlobUrl] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isMobile = Capacitor.getPlatform() !== 'web';

  const handleMobileRecording = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaBlobUrl(url);
    }
  };

  const startRecording = async () => {
    if (isMobile) {
      handleMobileRecording();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setMediaBlobUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setShowToast(true);
    setTitle('');
    setDescription('');
    setSteps('');
    setExpected('');
    setBuild('');
    setMediaBlobUrl(null);
  };

  const handleSendMail = () => {
    const subject = encodeURIComponent(`[BUG] ${title || 'Nuevo reporte'}`);
    const body = encodeURIComponent(
      `Proyecto: ${projects.find(p => p.id === project)?.name}\n` +
      `Severidad: ${severity}\n` +
      `Plataforma: ${platform}\n` +
      `Build: ${build}\n` +
      `Reproducibilidad: ${repro}\n\n` +
      `Descripción:\n${description}\n\n` +
      `Pasos para reproducir:\n${steps}\n\n` +
      `Resultado esperado:\n${expected}\n\n` +
      `Adjuntar video o capturas generadas desde la app.`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleExportPDF = () => {
    if (!title.trim()) {
      setShowToast(true);
      return;
    }

    const { userEmail } = useApp();
    const severityLabels: { [key: string]: string } = {
      low: 'Bajo',
      medium: 'Medio',
      high: 'Alto',
      critical: 'Criticidad'
    };

    generateBugReportPDF({
      title,
      description: description || 'No especificada',
      severity: severityLabels[severity] || severity,
      project: projects.find(p => p.id === project)?.name || project,
      steps: steps || 'No especificados',
      expected: expected || 'No especificado',
      actual: 'Ver descripción',
      environment: `${platform.toUpperCase()} - Build ${build || 'N/A'} - Repro: ${repro}`,
      attachments: mediaBlobUrl ? ['Video/Screenshot adjunto'] : [],
      reporter: userEmail || 'QA Tester',
      date: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="--background-ubisoft-dark">
          <IonTitle className="font-bold text-ubisoft-blue">Nuevo reporte</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding bg-ubisoft-dark">
        <div className="text-white max-w-3xl mx-auto pb-10">

          {/* Encabezado */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle size={18} className="text-ubisoft-blue" />
                Detalles del bug
              </h2>
              <p className="text-xs text-gray-400">Completa la información clave para un repro rápido.</p>
            </div>
          </div>

          {/* Formulario principal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ubisoft-card rounded-2xl border border-gray-800 p-4 space-y-4"
          >
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Título</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-ubisoft-blue"
                placeholder="Jugador atraviesa el mapa en zona norte"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-200">Severidad</label>
              <p className="text-xs text-gray-400 italic mb-2">En base a las métricas y valoraciones del documento</p>

              {/* Visual severity indicators */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs font-semibold text-green-400">Bajo (0-5)</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Cosmético</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-xs font-semibold text-yellow-400">Medio (6-12)</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Gameplay</p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span className="text-xs font-semibold text-orange-400">Alto (13-20)</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Bloqueo</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-xs font-semibold text-red-400">Criticidad (21-25)</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">Crash/Pérdida</p>
                </div>
              </div>

              <select
                value={severity}
                onChange={e => setSeverity(e.target.value)}
                className="w-full bg-gray-800 border-2 border-gray-600 rounded-xl px-4 py-3 text-sm font-medium text-white focus:outline-none focus:border-ubisoft-blue focus:bg-gray-700"
                style={{
                  backgroundImage: 'none',
                }}
              >
                <option value="low" className="bg-gray-800 text-white py-2">🟢 Bajo - Cosmético (Nivel 0-5)</option>
                <option value="medium" className="bg-gray-800 text-white py-2">🟡 Medio - Gameplay (Nivel 6-12)</option>
                <option value="high" className="bg-gray-800 text-white py-2">🟠 Alto - Bloqueo (Nivel 13-20)</option>
                <option value="critical" className="bg-gray-800 text-white py-2">🔴 Criticidad - Crash/Pérdida (Nivel 21-25)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Proyecto</label>
                <select
                  value={project}
                  onChange={e => setProject(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-ubisoft-blue"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400">Plataforma</label>
                <select
                  value={platform}
                  onChange={e => setPlatform(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-ubisoft-blue"
                >
                  <option value="pc">PC</option>
                  <option value="ps5">PS5</option>
                  <option value="xbox">Xbox Series</option>
                  <option value="mobile">Mobile / Cloud</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-gray-400">Build / versión</label>
                <input
                  type="text"
                  value={build}
                  onChange={e => setBuild(e.target.value)}
                  className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-ubisoft-blue"
                  placeholder="1.0.0-qa-branch"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-400 flex items-center gap-1">
                <ListChecks size={14} /> Pasos para reproducir
              </label>
              <textarea
                value={steps}
                onChange={e => setSteps(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 h-20 text-sm focus:outline-none focus:border-ubisoft-blue resize-none"
                placeholder="1. Entrar a misión X...
2. Abrir menú de inventario...
3. ..."
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-400">Descripción adicional</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 h-16 text-sm focus:outline-none focus:border-ubisoft-blue resize-none"
                placeholder="Contexto, frecuencia, logs relevantes, etc."
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-400">Resultado esperado</label>
              <textarea
                value={expected}
                onChange={e => setExpected(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 h-16 text-sm focus:outline-none focus:border-ubisoft-blue resize-none"
                placeholder="Qué debería ocurrir en lugar del bug."
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-gray-400">Reproducibilidad</label>
              <select
                value={repro}
                onChange={e => setRepro(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-ubisoft-blue"
              >
                <option value="siempre">100% - Siempre</option>
                <option value="frecuente">Frecuente</option>
                <option value="raro">Raro</option>
              </select>
            </div>
          </motion.div>

          {/* Evidencia de video */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-ubisoft-card rounded-2xl border border-gray-800 p-4 mt-4"
          >
            <h2 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <Camera size={16} className="text-ubisoft-blue" />
              Evidencia visual
            </h2>
            <div className="bg-black/40 rounded-xl p-5 border border-dashed border-gray-700 flex flex-col items-center justify-center min-h-[160px]">
              {!mediaBlobUrl && !isRecording && (
                <div className="space-y-3 text-center">
                  <p className="text-xs text-gray-400">Graba la pantalla o usa la cámara del dispositivo.</p>
                  <button
                    onClick={startRecording}
                    className="bg-ubisoft-blue px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 mx-auto"
                  >
                    {isMobile ? <Camera size={16} /> : <Monitor size={16} />}
                    {isMobile ? 'Grabar con cámara' : 'Grabar pantalla'}
                  </button>
                </div>
              )}
              {isRecording && (
                <button
                  onClick={stopRecording}
                  className="bg-red-600 px-6 py-2.5 rounded-full text-xs font-semibold mx-auto"
                >
                  Detener grabación
                </button>
              )}
              {mediaBlobUrl && (
                <div className="w-full space-y-3">
                  <video src={mediaBlobUrl} controls className="w-full rounded-lg border border-gray-700" />
                  <button
                    onClick={() => setMediaBlobUrl(null)}
                    className="text-xs text-gray-300 underline"
                  >
                    Reemplazar video
                  </button>
                </div>
              )}
            </div>
            <input
              type="file"
              accept="video/*"
              capture="environment"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </motion.div>

          {/* Acciones */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={handleExportPDF}
              disabled={!title}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl py-3.5 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              <Download size={18} />
              Exportar como PDF
            </button>
            <button
              onClick={handleSendMail}
              className="w-full border-2 border-gray-700 text-gray-200 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2 hover:border-ubisoft-blue transition-colors"
            >
              <FileText size={16} />
              Preparar correo con resumen
            </button>
            <button
              onClick={handleSubmit}
              disabled={!title || !description}
              className="w-full bg-white text-black rounded-xl py-3.5 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              Enviar a sistema QA
            </button>
          </div>
        </div>

        <IonLoading isOpen={loading} message="Enviando reporte..." />
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Reporte registrado correctamente"
          duration={2500}
          position="bottom"
          color="success"
        />
      </IonContent>
    </IonPage>
  );
};

export default BugReport;
