import React, { createContext, useContext, useEffect, useState } from 'react';

type ThemeContextType = {
    isNight: boolean;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isNight, setIsNight] = useState<boolean>(true);

    useEffect(() => {
        // Check localStorage first
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setIsNight(savedTheme === 'night');
        } else {
            // Default to time-based
            const hour = new Date().getHours();
            setIsNight(hour >= 18 || hour < 6);
        }
    }, []);

    const toggleTheme = () => {
        setIsNight(prev => {
            const newTheme = !prev;
            localStorage.setItem('theme', newTheme ? 'night' : 'day');
            return newTheme;
        });
    };

    return (
        <ThemeContext.Provider value={{ isNight, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
