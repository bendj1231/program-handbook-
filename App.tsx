import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { OperatingHandbookPage } from './components/OperatingHandbookPage';
import { ConfigProvider } from './context/ConfigContext';
import { ThemeProvider } from './context/ThemeContext';

const AppContent: React.FC = () => {
  const [showBars, setShowBars] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Startup Sequence
    // 1. Logo Display (0-2.5s)
    const logoTimer = setTimeout(() => {
      setShowBars(true);
    }, 2500);

    // 2. Loading Bars (2.5s-6s) -> App Start
    const appStartTimer = setTimeout(() => {
      setIsLoading(false);
    }, 6000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(appStartTimer);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden font-['Raleway'] transition-colors duration-300 dark:bg-zinc-950 dark:text-white bg-zinc-200 text-black">
      {isLoading ? (
        <LoadingScreen showBars={showBars} />
      ) : (
        <OperatingHandbookPage />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ConfigProvider>
        <AppContent />
      </ConfigProvider>
    </ThemeProvider>
  );
};

export default App;