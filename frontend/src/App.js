import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { GoogleOAuthProvider } from '@react-oauth/google';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import LoadingScreen from './components/LoadingScreen';
import SecurityQuestionsPage from './components/SecurityQuestionsPage';
import SetupSecurityQuestionsPage from './components/SetupSecurityQuestionsPage';
import DashboardPage from './components/DashboardPage';
import { AnimatePresence, motion } from 'framer-motion';

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

function App() {
  const [auth, setAuth] = useState({ token: null, user: null });
  const [currentPage, setCurrentPage] = useState('login');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      axios.get('http://127.0.0.1:8000/api/profile/', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(response => {
        setAuth({ token, user: response.data });
      }).catch(() => {
        localStorage.clear();
      });
    }
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  const handleLogin = (data) => {
    localStorage.setItem('accessToken', data.access);
    localStorage.setItem('refreshToken', data.refresh);
    // Después de guardar el token, obtenemos el perfil del usuario
    axios.get('http://127.0.0.1:8000/api/profile/', {
      headers: { Authorization: `Bearer ${data.access}` }
    }).then(response => {
      setAuth({ token: data.access, user: response.data });
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    setAuth({ token: null, user: null });
    setCurrentPage('login');
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  // Validar configuración de Google OAuth
  if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID.includes('TU_GOOGLE_CLIENT_ID')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ Error de Configuración</h2>
          <p className="text-gray-700 mb-4">
            El Google OAuth Client ID no está configurado correctamente.
          </p>
          <p className="text-sm text-gray-600 mb-4">
            Por favor, revisa el archivo <code>SOLUCIONAR_OAUTH_ERROR.md</code> para obtener instrucciones detalladas.
          </p>
          <div className="bg-gray-100 p-3 rounded text-left text-xs">
            <strong>CLIENT_ID actual:</strong><br/>
            <code>{GOOGLE_CLIENT_ID || 'No definido'}</code>
          </div>
        </div>
      </div>
    );
  }

  if (auth.token && auth.user) {
    return <DashboardPage user={auth.user} handleLogout={handleLogout} />;
  }

  const renderAuthPage = () => {
    switch (currentPage) {
      case 'signup': return <SignupPage navigateTo={navigateTo} />;
      case 'forgot-password': return <SecurityQuestionsPage navigateTo={navigateTo} />;
      case 'setup-security-questions': return <SetupSecurityQuestionsPage navigateTo={navigateTo} />;
      case 'login': default: return <LoginPage navigateTo={navigateTo} handleLogin={handleLogin} />;
    }
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="min-h-screen flex items-center justify-center bg-cover p-4" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=2670&auto-format&fit=crop)'}}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {renderAuthPage()}
          </motion.div>
        </AnimatePresence>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
