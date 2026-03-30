import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); // 'light' or 'dark'
  const [alertLevel, setAlertLevel] = useState(0); // 0 to 100

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <AppContext.Provider value={{ theme, toggleTheme, alertLevel, setAlertLevel }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook for easier access
export const useApp = () => useContext(AppContext);