import React, { useState, useRef } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonIcon, IonToast, IonLoading } from '@ionic/react';
import { videocam, send, alertCircle } from 'ionicons/icons';
import { Video, Monitor, StopCircle, Camera, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Capacitor } from '@capacitor/core';

const ReportBug: React.FC = () => {
  const { projects } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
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
      console.error("Error", error);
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
    setMediaBlobUrl(null);
  };

  const generatePDF = () => {
    const blob = new Blob([`Titulo: ${title}\nDesc: ${description}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report.txt';
    a.click();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="--background-ubisoft-dark">
          <IonTitle className="font-bold text-ubisoft-blue">Nuevo Reporte</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding bg-ubisoft-dark">
        <div className="p-4 space-y-6 text-white">
           <div className="space-y-4">
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-black/30 p-3 rounded border border-gray-700 text-white" placeholder="Título" />
              <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-black/30 p-3 rounded border border-gray-700 text-white h-32" placeholder="Descripción" />
           </div>
           
           <div className="bg-black/50 p-6 rounded border border-gray-700 text-center">
              {!mediaBlobUrl && !isRecording && (
                 <button onClick={startRecording} className="bg-ubisoft-blue px-6 py-3 rounded-full text-white font-bold flex items-center gap-2 mx-auto">
                    {isMobile ? <Camera /> : <Monitor />}
                    {isMobile ? "Grabar Cámara" : "Grabar Pantalla"}
                 </button>
              )}
              {isRecording && (
                 <button onClick={stopRecording} className="bg-red-600 px-6 py-3 rounded-full text-white font-bold mx-auto">
                    Detener
                 </button>
              )}
              {mediaBlobUrl && <video src={mediaBlobUrl} controls className="w-full rounded mt-4" />}
           </div>

           <div className="flex gap-4">
              <button onClick={generatePDF} className="flex-1 border border-gray-700 p-3 rounded text-gray-300">PDF</button>
              <button onClick={handleSubmit} className="flex-1 bg-white text-black p-3 rounded font-bold">Enviar</button>
           </div>
        </div>
        <input type="file" accept="video/*" capture="environment" ref={fileInputRef} onChange={handleFileChange} style={{display: 'none'}} />
        <IonLoading isOpen={loading} message="Enviando..." />
        <IonToast isOpen={showToast} onDidDismiss={() => setShowToast(false)} message="Enviado" duration={2000} color="success" />
      </IonContent>
    </IonPage>
  );
};
export default ReportBug;
