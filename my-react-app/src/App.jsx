import React from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { Container, GlassCard, ProgressBar, ActionButton } from './components/StyledElements.jsx';

const Dashboard = () => {
  const { theme, toggleTheme, alertLevel, setAlertLevel } = useApp();

  return (
    <Container mode={theme}>
      <GlassCard mode={theme} warning={alertLevel}>
        <h1>System Monitor</h1>
        <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
        
        <ProgressBar width={alertLevel} />
        
        <h3>Load: {alertLevel}%</h3>
        
        <div>
          <ActionButton primary onClick={toggleTheme}>Toggle Theme</ActionButton>
          <ActionButton onClick={() => setAlertLevel(prev => Math.min(prev + 20, 100))}>Boost Load</ActionButton>
          <ActionButton onClick={() => setAlertLevel(0)}>Reset</ActionButton>
        </div>
      </GlassCard>
    </Container>
  );
};

const App = () => {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
};

export default App;
