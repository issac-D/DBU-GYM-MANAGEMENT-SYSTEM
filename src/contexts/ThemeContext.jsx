import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

useEffect(() => {
  // Force apply to both html and body
  document.documentElement.className = ''; 
  document.body.className = '';
  
  const newClass = theme === 'dark' ? 'theme-dark' : 'theme-light';
  document.documentElement.classList.add(newClass);
  document.body.classList.add(newClass);
  
  localStorage.setItem('theme', theme);
}, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}