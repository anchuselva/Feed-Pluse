import { useState, useEffect } from 'react';
import { PremiumFeedbackForm } from './components/pages/PremiumFeedbackForm';
import { PremiumLogin } from './components/pages/PremiumLogin';
import { PremiumDashboard } from './components/pages/PremiumDashboard';
import { ThemeProvider } from './components/ThemeProvider';
import { apiService } from './services/api.service';
import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'motion/react';
import { PointerGlow } from './components/PointerGlow';

type Route = 'feedback' | 'login' | 'dashboard';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>('feedback');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication status
    setIsAuthenticated(apiService.isAuthenticated());

    // Handle hash-based routing
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'login') {
        setCurrentRoute('login');
      } else if (hash === 'dashboard') {
        if (apiService.isAuthenticated()) {
          setCurrentRoute('dashboard');
        } else {
          setCurrentRoute('login');
        }
      } else {
        setCurrentRoute('feedback');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentRoute('dashboard');
    window.location.hash = 'dashboard';
  };

  const handleLogout = () => {
    apiService.logout();
    setIsAuthenticated(false);
    setCurrentRoute('feedback');
    window.location.hash = '';
  };

  return (
    <ThemeProvider>
      <PointerGlow />
      <div className="min-h-screen transition-colors duration-300">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentRoute}-progress`}
            className="route-progress fixed inset-x-0 top-0 z-[100] h-0.5 bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400"
          />
          <motion.main
            key={currentRoute}
            initial={{ opacity: 0, y: 14, scale: 0.995, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, scale: 0.998, filter: 'blur(5px)' }}
            transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentRoute === 'feedback' && <PremiumFeedbackForm />}
            {currentRoute === 'login' && <PremiumLogin onLoginSuccess={handleLoginSuccess} />}
            {currentRoute === 'dashboard' && <PremiumDashboard onLogout={handleLogout} />}
          </motion.main>
        </AnimatePresence>
      </div>
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}
