import React, { createContext, useState, useContext, useEffect } from 'react';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'development' | 'paused' | 'completed';
  createdAt: string;
  bugsCount: number;
  team: string;
}

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  userEmail: string | null;
  login: (email: string, rememberMe?: boolean) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultProjects: Project[] = [
  { id: 'ac-mirage', name: "Assassin's Creed Mirage", description: 'Open world action-adventure', status: 'active', createdAt: '2024-01-15', bugsCount: 45, team: 'Team Alpha' },
  { id: 'ac-red', name: "Assassin's Creed Red", description: 'Feudal Japan setting', status: 'development', createdAt: '2024-02-20', bugsCount: 32, team: 'Team Beta' },
  { id: 'farcry-7', name: "Far Cry 7 (Project Blackbird)", description: 'Next-gen FPS experience', status: 'development', createdAt: '2024-03-10', bugsCount: 78, team: 'Team Gamma' },
  { id: 'r6-siege', name: "Rainbow Six Siege", description: 'Tactical shooter', status: 'active', createdAt: '2023-05-01', bugsCount: 23, team: 'Team Delta' },
  { id: 'xdefiant', name: "XDefiant", description: 'Free-to-play arena shooter', status: 'active', createdAt: '2024-01-05', bugsCount: 56, team: 'Team Epsilon' },
  { id: 'division-heartland', name: "The Division Heartland", description: 'Free-to-play survival', status: 'paused', createdAt: '2023-08-12', bugsCount: 12, team: 'Team Zeta' },
  { id: 'ghost-recon', name: "Ghost Recon Over", description: 'Tactical military shooter', status: 'development', createdAt: '2024-04-01', bugsCount: 34, team: 'Team Eta' },
  { id: 'splinter-cell', name: "Splinter Cell Remake", description: 'Stealth action remake', status: 'development', createdAt: '2023-11-20', bugsCount: 67, team: 'Team Theta' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('ubisoft_dark_mode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('ubisoft_user_email');
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('ubisoft_projects');
    return saved ? JSON.parse(saved) : defaultProjects;
  });

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('ubisoft_dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('ubisoft_projects', JSON.stringify(projects));
  }, [projects]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const id = projectData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newProject: Project = {
      ...projectData,
      id,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(projects.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const login = (email: string, rememberMe: boolean = false) => {
    if (rememberMe) {
      localStorage.setItem('ubisoft_user_email', email);
      localStorage.setItem('ubisoft_remember_me', 'true');
    } else {
      sessionStorage.setItem('ubisoft_user_email', email);
    }
    setUserEmail(email);
  };

  const logout = () => {
    localStorage.removeItem('ubisoft_user_email');
    localStorage.removeItem('ubisoft_remember_me');
    sessionStorage.removeItem('ubisoft_user_email');
    setUserEmail(null);
  };

  return (
    <AppContext.Provider value={{
      darkMode,
      toggleDarkMode,
      projects,
      addProject,
      updateProject,
      deleteProject,
      userEmail,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
