import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonSearchbar, IonModal, IonButton, IonSelect, IonSelectOption, IonToast } from '@ionic/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, Filter, FolderOpen, Users, Bug } from 'lucide-react';
import { useApp, Project } from '../context/AppContext';

const ProjectManagement: React.FC = () => {
    const { projects, addProject, updateProject, deleteProject } = useApp();
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
    const [toast, setToast] = useState({ show: false, message: '', color: 'success' });

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'development' as Project['status'],
        bugsCount: 0,
        team: '',
    });

    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(searchText.toLowerCase()) ||
            project.description.toLowerCase().includes(searchText.toLowerCase());
        const matchesFilter = filterStatus === 'all' || project.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const handleOpenModal = (project?: Project) => {
        if (project) {
            setEditingProject(project);
            setFormData({
                name: project.name,
                description: project.description,
                status: project.status,
                bugsCount: project.bugsCount,
                team: project.team,
            });
        } else {
            setEditingProject(null);
            setFormData({
                name: '',
                description: '',
                status: 'development',
                bugsCount: 0,
                team: '',
            });
        }
        setShowModal(true);
    };

    const handleSave = () => {
        if (!formData.name.trim()) {
            setToast({ show: true, message: 'El nombre es requerido', color: 'danger' });
            return;
        }

        if (editingProject) {
            updateProject(editingProject.id, formData);
            setToast({ show: true, message: 'Proyecto actualizado exitosamente', color: 'success' });
        } else {
            addProject(formData);
            setToast({ show: true, message: 'Proyecto creado exitosamente', color: 'success' });
        }
        setShowModal(false);
    };

    const handleDelete = (id: string) => {
        deleteProject(id);
        setShowDeleteConfirm(null);
        setToast({ show: true, message: 'Proyecto eliminado', color: 'warning' });
    };

    const getStatusColor = (status: Project['status']) => {
        switch (status) {
            case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
            case 'development': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
            case 'completed': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
        }
    };

    const getStatusLabel = (status: Project['status']) => {
        switch (status) {
            case 'active': return 'Activo';
            case 'development': return 'En desarrollo';
            case 'paused': return 'Pausado';
            case 'completed': return 'Completado';
        }
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar className="--background-ubisoft-dark">
                    <IonTitle className="font-bold text-ubisoft-blue">Gestión de Proyectos</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding bg-ubisoft-dark">
                <div className="text-white max-w-6xl mx-auto pb-20">

                    {/* Header Actions */}
                    <div className="mb-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold">Proyectos</h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    {filteredProjects.length} de {projects.length} proyectos
                                </p>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleOpenModal()}
                                className="bg-ubisoft-blue px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg"
                            >
                                <Plus size={20} />
                                Nuevo Proyecto
                            </motion.button>
                        </div>

                        {/* Search and Filter */}
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <IonSearchbar
                                    value={searchText}
                                    onIonInput={e => setSearchText(e.detail.value!)}
                                    placeholder="Buscar proyectos..."
                                    className="custom-searchbar"
                                />
                            </div>
                            <select
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                                className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-ubisoft-blue"
                            >
                                <option value="all">Todos los estados</option>
                                <option value="active">Activo</option>
                                <option value="development">En desarrollo</option>
                                <option value="paused">Pausado</option>
                                <option value="completed">Completado</option>
                            </select>
                        </div>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <AnimatePresence>
                            {filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="bg-ubisoft-card rounded-2xl border border-gray-800 p-5 hover:border-ubisoft-blue/50 transition-all"
                                >
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                                            <p className="text-xs text-gray-400 line-clamp-2">{project.description}</p>
                                        </div>
                                    </div>

                                    {/* Status Badge */}
                                    <div className="mb-4">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                                            {getStatusLabel(project.status)}
                                        </span>
                                    </div>

                                    {/* Stats */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <div className="bg-black/30 rounded-lg p-2">
                                            <div className="flex items-center gap-2 text-gray-400 mb-1">
                                                <Bug size={14} />
                                                <span className="text-xs">Bugs</span>
                                            </div>
                                            <p className="text-lg font-bold">{project.bugsCount}</p>
                                        </div>
                                        <div className="bg-black/30 rounded-lg p-2">
                                            <div className="flex items-center gap-2 text-gray-400 mb-1">
                                                <Users size={14} />
                                                <span className="text-xs">Equipo</span>
                                            </div>
                                            <p className="text-sm font-semibold truncate">{project.team}</p>
                                        </div>
                                    </div>

                                    {/* Created Date */}
                                    <p className="text-xs text-gray-500 mb-4">
                                        Creado: {new Date(project.createdAt).toLocaleDateString('es-ES')}
                                    </p>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleOpenModal(project)}
                                            className="flex-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg py-2 text-sm font-semibold flex items-center justify-center gap-2"
                                        >
                                            <Edit2 size={14} />
                                            Editar
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setShowDeleteConfirm(project.id)}
                                            className="flex-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg py-2 text-sm font-semibold flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={14} />
                                            Eliminar
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Empty State */}
                    {filteredProjects.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <FolderOpen size={64} className="mx-auto text-gray-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-400 mb-2">No se encontraron proyectos</h3>
                            <p className="text-sm text-gray-500">
                                {searchText || filterStatus !== 'all'
                                    ? 'Intenta ajustar los filtros de búsqueda'
                                    : 'Comienza creando tu primer proyecto'}
                            </p>
                        </motion.div>
                    )}
                </div>

                {/* Create/Edit Modal */}
                <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
                    <IonHeader>
                        <IonToolbar>
                            <IonTitle>{editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}</IonTitle>
                        </IonToolbar>
                    </IonHeader>
                    <IonContent className="ion-padding">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Nombre del Proyecto</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-ubisoft-blue"
                                    placeholder="Ej: Assassin's Creed Nexus"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Descripción</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-ubisoft-blue resize-none"
                                    placeholder="Descripción breve del proyecto"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Estado</label>
                                <select
                                    value={formData.status}
                                    onChange={e => setFormData({ ...formData, status: e.target.value as Project['status'] })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-ubisoft-blue"
                                >
                                    <option value="development">En desarrollo</option>
                                    <option value="active">Activo</option>
                                    <option value="paused">Pausado</option>
                                    <option value="completed">Completado</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Equipo</label>
                                <input
                                    type="text"
                                    value={formData.team}
                                    onChange={e => setFormData({ ...formData, team: e.target.value })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-ubisoft-blue"
                                    placeholder="Ej: Team Alpha"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Número de Bugs</label>
                                <input
                                    type="number"
                                    value={formData.bugsCount}
                                    onChange={e => setFormData({ ...formData, bugsCount: parseInt(e.target.value) || 0 })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-ubisoft-blue"
                                    placeholder="0"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 bg-gray-700 text-white rounded-xl py-3 font-semibold"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex-1 bg-ubisoft-blue text-white rounded-xl py-3 font-semibold"
                                >
                                    {editingProject ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </div>
                    </IonContent>
                </IonModal>

                {/* Delete Confirmation Modal */}
                <IonModal isOpen={!!showDeleteConfirm} onDidDismiss={() => setShowDeleteConfirm(null)}>
                    <IonContent className="ion-padding">
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <Trash2 size={64} className="text-red-400 mb-4" />
                            <h2 className="text-xl font-bold mb-2">¿Eliminar proyecto?</h2>
                            <p className="text-gray-400 mb-6">
                                Esta acción no se puede deshacer. Todos los datos asociados se perderán.
                            </p>
                            <div className="flex gap-3 w-full">
                                <button
                                    onClick={() => setShowDeleteConfirm(null)}
                                    className="flex-1 bg-gray-700 text-white rounded-xl py-3 font-semibold"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={() => handleDelete(showDeleteConfirm!)}
                                    className="flex-1 bg-red-600 text-white rounded-xl py-3 font-semibold"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </IonContent>
                </IonModal>

                {/* Toast */}
                <IonToast
                    isOpen={toast.show}
                    onDidDismiss={() => setToast({ ...toast, show: false })}
                    message={toast.message}
                    duration={2000}
                    color={toast.color as any}
                    position="bottom"
                />
            </IonContent>
        </IonPage>
    );
};

export default ProjectManagement;
