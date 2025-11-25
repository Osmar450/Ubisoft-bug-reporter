import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ThemeToggle: React.FC = () => {
    const { darkMode, toggleDarkMode } = useApp();

    return (
        <motion.button
            onClick={toggleDarkMode}
            className="relative w-16 h-8 rounded-full bg-gray-700 dark:bg-gray-600 p-1 transition-colors duration-300"
            whileTap={{ scale: 0.95 }}
        >
            <motion.div
                className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center"
                animate={{
                    left: darkMode ? '4px' : 'calc(100% - 28px)',
                }}
                transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                }}
            >
                {darkMode ? (
                    <Moon size={14} className="text-gray-800" />
                ) : (
                    <Sun size={14} className="text-yellow-500" />
                )}
            </motion.div>
        </motion.button>
    );
};

export default ThemeToggle;
