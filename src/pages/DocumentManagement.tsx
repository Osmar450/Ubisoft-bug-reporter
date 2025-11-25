import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import { motion } from 'framer-motion';
import { FileText, BarChart3, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const DocumentManagement: React.FC = () => {
    const [selectedSegment, setSelectedSegment] = useState<'metrics' | 'documents'>('metrics');

    // Datos de ejemplo para métricas e indicadores
    const metrics = [
        {
            id: 1,
            name: 'Bugs Críticos Resueltos',
            value: '87%',
            trend: '+12%',
            status: 'success',
            icon: CheckCircle,
            color: 'text-green-400'
        },
        {
            id: 2,
            name: 'Tiempo Promedio de Resolución',
            value: '4.2 días',
            trend: '-1.3 días',
            status: 'success',
            icon: Clock,
            color: 'text-blue-400'
        },
        {
            id: 3,
            name: 'Bugs Pendientes',
            value: '23',
            trend: '+5',
            status: 'warning',
            icon: AlertCircle,
            color: 'text-yellow-400'
        },
        {
            id: 4,
            name: 'Índice de Calidad',
            value: '92/100',
            trend: '+8',
            status: 'success',
            icon: TrendingUp,
            color: 'text-green-400'
        }
    ];

    // Datos de riesgos ISO 31000
    const risks = [
        { id: 'R1', riesgo: 'Build inestable o incompleta', prob: 3, imp: 3, nivel: 9, semaforo: '🟡', controles: 'Validación automática de integridad (CI/CD)', responsable: 'Coordinador QA' },
        { id: 'R2', riesgo: 'Retraso en la entrega de correcciones (Dev)', prob: 2, imp: 3, nivel: 6, semaforo: '🟡', controles: 'Reuniones diarias QA-Dev y tableros JIRA', responsable: 'Líder QA' },
        { id: 'R3', riesgo: 'Errores no reproducibles (falta de logs)', prob: 2, imp: 2, nivel: 4, semaforo: '🟢', controles: 'Logs automáticos y herramientas de captura', responsable: 'QA Técnico' },
        { id: 'R4', riesgo: 'Comunicación deficiente entre QA y desarrollo', prob: 3, imp: 3, nivel: 9, semaforo: '🟡', controles: 'Integración de QA en sprints (Agile QA)', responsable: 'Líder QA' },
        { id: 'R5', riesgo: 'Saturación de bugs en etapa final', prob: 3, imp: 4, nivel: 12, semaforo: '🟡', controles: 'Testing progresivo y control de backlog', responsable: 'Coordinador QA' },
        { id: 'R6', riesgo: 'Rotación o falta de testers especializados', prob: 2, imp: 3, nivel: 6, semaforo: '🟡', controles: 'Banco de testers certificados y plan de sustitución', responsable: 'RRHH / Líder QA' },
        { id: 'R7', riesgo: 'Falla en herramientas de testing o servidores', prob: 2, imp: 2, nivel: 4, semaforo: '🟢', controles: 'Respaldos automáticos y redundancia de servidores', responsable: 'QA Técnico' },
        { id: 'R8', riesgo: 'Presión de lanzamiento que reduce cobertura', prob: 3, imp: 5, nivel: 15, semaforo: '🔴', controles: 'Control de plazos bajo metodología Agile', responsable: 'Prod. / Dir. Proyecto' },
        { id: 'R9', riesgo: 'Pérdida de información de bugs', prob: 1, imp: 4, nivel: 4, semaforo: '🟢', controles: 'Respaldos diarios automáticos de JIRA/DevTrack', responsable: 'Coordinador QA' },
        { id: 'R10', riesgo: 'Errores en la localización (idiomas/cultura)', prob: 2, imp: 3, nivel: 6, semaforo: '🟡', controles: 'Validación con QA regionales y herramientas lingüísticas', responsable: 'QA Lingüístico' },
    ];

    // Datos de ejemplo para información documentada
    const documents = [
        {
            id: 1,
            title: 'Guía de Severidad de Bugs',
            description: 'Criterios para clasificar bugs según impacto',
            category: 'Procedimientos',
            lastUpdate: '2025-11-20',
            severity: {
                bajo: 'Bugs cosméticos sin impacto en gameplay',
                medio: 'Bugs que afectan gameplay pero tienen workaround',
                alto: 'Bugs que bloquean funcionalidades importantes',
                criticidad: 'Bugs que causan crashes o pérdida de datos'
            }
        },
        {
            id: 2,
            title: 'Métricas de Calidad QA',
            description: 'Indicadores clave de rendimiento del equipo QA',
            category: 'Métricas',
            lastUpdate: '2025-11-22',
            metrics: [
                'Tasa de detección de bugs pre-release',
                'Tiempo promedio de verificación',
                'Cobertura de pruebas por módulo'
            ]
        },
        {
            id: 3,
            title: 'Proceso de Reporte de Bugs',
            description: 'Flujo completo desde detección hasta resolución',
            category: 'Procedimientos',
            lastUpdate: '2025-11-18',
            steps: [
                'Detección y reproducción del bug',
                'Clasificación de severidad',
                'Asignación al equipo correspondiente',
                'Verificación y cierre'
            ]
        }
    ];

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar className="--background-ubisoft-dark">
                    <IonTitle className="font-bold text-ubisoft-blue">Gestión de Documentación</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding bg-ubisoft-dark">
                <div className="text-white max-w-4xl mx-auto pb-10">

                    {/* Segmento de navegación */}
                    <IonSegment
                        value={selectedSegment}
                        onIonChange={e => setSelectedSegment(e.detail.value as 'metrics' | 'documents')}
                        className="mb-6"
                    >
                        <IonSegmentButton value="metrics">
                            <IonLabel className="flex items-center gap-2">
                                <BarChart3 size={16} />
                                Métricas e Indicadores
                            </IonLabel>
                        </IonSegmentButton>
                        <IonSegmentButton value="documents">
                            <IonLabel className="flex items-center gap-2">
                                <FileText size={16} />
                                Información Documentada
                            </IonLabel>
                        </IonSegmentButton>
                    </IonSegment>

                    {/* Sección de Métricas e Indicadores */}
                    {selectedSegment === 'metrics' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                        >
                            <div className="mb-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <BarChart3 className="text-ubisoft-blue" />
                                    Métricas e Indicadores
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    Indicadores clave de rendimiento del sistema de QA
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {metrics.map((metric) => {
                                    const Icon = metric.icon;
                                    return (
                                        <motion.div
                                            key={metric.id}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="bg-ubisoft-card rounded-2xl border border-gray-800 p-5"
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <div className={`${metric.color}`}>
                                                    <Icon size={24} />
                                                </div>
                                                <span className={`text-xs px-2 py-1 rounded-full ${metric.status === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                                                    }`}>
                                                    {metric.trend}
                                                </span>
                                            </div>
                                            <h3 className="text-sm text-gray-400 mb-1">{metric.name}</h3>
                                            <p className="text-2xl font-bold">{metric.value}</p>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Tabla de Riesgos ISO 31000 */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-ubisoft-card rounded-2xl border border-gray-800 p-5 mt-6"
                            >
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    <AlertCircle size={18} className="text-ubisoft-blue" />
                                    Semaforización del Riesgo (ISO 31000)
                                </h3>

                                {/* Metodología */}
                                <div className="bg-black/30 p-4 rounded-xl mb-4 border border-gray-700">
                                    <p className="text-sm text-gray-300 mb-2">
                                        De acuerdo con la metodología ISO 31000 citada en el documento, el nivel de riesgo se calcula con la fórmula:
                                        <span className="font-bold text-ubisoft-blue"> Nivel = Probabilidad × Impacto</span>
                                    </p>
                                    <div className="grid grid-cols-3 gap-3 mt-3 text-xs">
                                        <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-2">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                                <span className="font-semibold text-green-400">Bajo (0-5)</span>
                                            </div>
                                            <p className="text-gray-400">Riesgo controlado, monitoreo básico</p>
                                        </div>
                                        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-2">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                                <span className="font-semibold text-yellow-400">Medio (6-12)</span>
                                            </div>
                                            <p className="text-gray-400">Riesgo moderado, requiere control preventivo</p>
                                        </div>
                                        <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-2">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                                <span className="font-semibold text-red-400">Alto (13-25)</span>
                                            </div>
                                            <p className="text-gray-400">Riesgo crítico, requiere acción inmediata</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Tabla de Riesgos */}
                                <div className="overflow-x-auto">
                                    <table className="w-full text-xs">
                                        <thead>
                                            <tr className="border-b border-gray-700">
                                                <th className="text-left py-2 px-2 text-gray-400 font-semibold">ID</th>
                                                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Riesgo</th>
                                                <th className="text-center py-2 px-2 text-gray-400 font-semibold">Prob.</th>
                                                <th className="text-center py-2 px-2 text-gray-400 font-semibold">Imp.</th>
                                                <th className="text-center py-2 px-2 text-gray-400 font-semibold">Nivel</th>
                                                <th className="text-center py-2 px-2 text-gray-400 font-semibold">Estado</th>
                                                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Controles Existentes</th>
                                                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Responsable</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {risks.map((risk, idx) => (
                                                <tr key={risk.id} className={`border-b border-gray-800 hover:bg-white/5 transition-colors ${idx % 2 === 0 ? 'bg-black/20' : ''}`}>
                                                    <td className="py-2 px-2 font-semibold text-ubisoft-blue">{risk.id}</td>
                                                    <td className="py-2 px-2 text-gray-300">{risk.riesgo}</td>
                                                    <td className="py-2 px-2 text-center text-gray-300">{risk.prob}</td>
                                                    <td className="py-2 px-2 text-center text-gray-300">{risk.imp}</td>
                                                    <td className="py-2 px-2 text-center">
                                                        <span className={`px-2 py-1 rounded-full font-semibold ${risk.nivel <= 5 ? 'bg-green-500/20 text-green-400' :
                                                                risk.nivel <= 12 ? 'bg-yellow-500/20 text-yellow-400' :
                                                                    'bg-red-500/20 text-red-400'
                                                            }`}>
                                                            {risk.nivel}
                                                        </span>
                                                    </td>
                                                    <td className="py-2 px-2 text-center text-xl">{risk.semaforo}</td>
                                                    <td className="py-2 px-2 text-gray-400 text-xs">{risk.controles}</td>
                                                    <td className="py-2 px-2 text-gray-300">{risk.responsable}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Resumen de Riesgos */}
                                <div className="grid grid-cols-3 gap-3 mt-4">
                                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-center">
                                        <div className="text-2xl font-bold text-green-400">3</div>
                                        <div className="text-xs text-gray-400 mt-1">Riesgos Bajos 🟢</div>
                                    </div>
                                    <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 text-center">
                                        <div className="text-2xl font-bold text-yellow-400">6</div>
                                        <div className="text-xs text-gray-400 mt-1">Riesgos Medios 🟡</div>
                                    </div>
                                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-center">
                                        <div className="text-2xl font-bold text-red-400">1</div>
                                        <div className="text-xs text-gray-400 mt-1">Riesgos Altos 🔴</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Gráfico de tendencias */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-ubisoft-card rounded-2xl border border-gray-800 p-5 mt-6"
                            >
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <TrendingUp size={18} className="text-ubisoft-blue" />
                                    Valoración de Documentos
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-400">Completitud de Documentación</span>
                                            <span className="font-semibold">94%</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2">
                                            <div className="bg-ubisoft-blue h-2 rounded-full" style={{ width: '94%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-400">Actualización de Procedimientos</span>
                                            <span className="font-semibold">88%</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2">
                                            <div className="bg-green-400 h-2 rounded-full" style={{ width: '88%' }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-400">Cumplimiento de Estándares</span>
                                            <span className="font-semibold">91%</span>
                                        </div>
                                        <div className="w-full bg-gray-700 rounded-full h-2">
                                            <div className="bg-blue-400 h-2 rounded-full" style={{ width: '91%' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Sección de Información Documentada */}
                    {selectedSegment === 'documents' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                        >
                            <div className="mb-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <FileText className="text-ubisoft-blue" />
                                    Información Documentada
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    Documentos y procedimientos del sistema de gestión
                                </p>
                            </div>

                            {documents.map((doc) => (
                                <motion.div
                                    key={doc.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-ubisoft-card rounded-2xl border border-gray-800 p-5"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-lg font-semibold">{doc.title}</h3>
                                            <p className="text-sm text-gray-400 mt-1">{doc.description}</p>
                                        </div>
                                        <span className="text-xs px-3 py-1 rounded-full bg-ubisoft-blue/20 text-ubisoft-blue whitespace-nowrap">
                                            {doc.category}
                                        </span>
                                    </div>

                                    {/* Severidad */}
                                    {doc.severity && (
                                        <div className="mt-4 space-y-2">
                                            <h4 className="text-sm font-semibold text-gray-300">Niveles de Severidad:</h4>
                                            <div className="grid grid-cols-1 gap-2 text-xs">
                                                <div className="flex items-start gap-2 bg-black/30 p-2 rounded">
                                                    <span className="font-semibold text-green-400 min-w-[80px]">Bajo:</span>
                                                    <span className="text-gray-300">{doc.severity.bajo}</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-black/30 p-2 rounded">
                                                    <span className="font-semibold text-yellow-400 min-w-[80px]">Medio:</span>
                                                    <span className="text-gray-300">{doc.severity.medio}</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-black/30 p-2 rounded">
                                                    <span className="font-semibold text-orange-400 min-w-[80px]">Alto:</span>
                                                    <span className="text-gray-300">{doc.severity.alto}</span>
                                                </div>
                                                <div className="flex items-start gap-2 bg-black/30 p-2 rounded">
                                                    <span className="font-semibold text-red-400 min-w-[80px]">Criticidad:</span>
                                                    <span className="text-gray-300">{doc.severity.criticidad}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Métricas */}
                                    {doc.metrics && (
                                        <div className="mt-4 space-y-2">
                                            <h4 className="text-sm font-semibold text-gray-300">Métricas incluidas:</h4>
                                            <ul className="list-disc list-inside text-xs text-gray-400 space-y-1">
                                                {doc.metrics.map((metric, idx) => (
                                                    <li key={idx}>{metric}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Pasos */}
                                    {doc.steps && (
                                        <div className="mt-4 space-y-2">
                                            <h4 className="text-sm font-semibold text-gray-300">Pasos del proceso:</h4>
                                            <ol className="list-decimal list-inside text-xs text-gray-400 space-y-1">
                                                {doc.steps.map((step, idx) => (
                                                    <li key={idx}>{step}</li>
                                                ))}
                                            </ol>
                                        </div>
                                    )}

                                    <div className="mt-4 pt-3 border-t border-gray-700 flex items-center justify-between text-xs text-gray-500">
                                        <span>Última actualización: {doc.lastUpdate}</span>
                                        <button className="text-ubisoft-blue hover:underline">Ver detalles</button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </IonContent>
        </IonPage>
    );
};

export default DocumentManagement;
