import React, { useState } from 'react';
import axios from 'axios';
import { MoniFlyLogo } from './Logo';
import { EyeOpenIcon, EyeSlashIcon } from './PasswordIcons';
import { GoogleIcon } from './GoogleIcon';
import { GoogleLoginButton } from './GoogleLoginButton';

const LockIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>);
const EmailIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>);

export default function LoginPage({ navigateTo, handleLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Verificar si Google OAuth está configurado
  const isGoogleOAuthConfigured = process.env.REACT_APP_GOOGLE_CLIENT_ID && 
    process.env.REACT_APP_GOOGLE_CLIENT_ID !== "TU_GOOGLE_CLIENT_ID.apps.googleusercontent.com" && 
    process.env.REACT_APP_GOOGLE_CLIENT_ID.includes('.apps.googleusercontent.com');

  // Función alternativa cuando Google OAuth no está configurado
  const handleGoogleLoginFallback = () => {
    setError('Google OAuth no está configurado. Por favor, configura REACT_APP_GOOGLE_CLIENT_ID en el archivo .env');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api'}/token/`, { username, password });
      handleLogin(response.data); // Usar la función handleLogin del App.js
      alert('¡Inicio de sesión exitoso!');
    } catch (err) {
      setError('Usuario o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
      <div className="flex justify-center mb-6"> <MoniFlyLogo size={200} /> </div>
      <p className="text-gray-600 text-center mb-8">Organiza tus finanzas y vuela ligero.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative"><div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><EmailIcon /></div><input type="text" placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue transition" required/></div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><LockIcon /></div>
          <input type={showPassword ? "text" : "password"} placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-10 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue transition" required/>
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {showPassword ? <EyeSlashIcon /> : <EyeOpenIcon />}
          </button>
        </div>
        {error && <p className="text-center text-red-500 bg-red-100 p-2 rounded-lg">{error}</p>}
        <button type="submit" disabled={loading} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg hover:scale-105 transform transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-monifly-light-blue disabled:opacity-50 disabled:cursor-not-allowed">{loading ? 'Ingresando...' : 'Ingresar'}</button>
      </form>

      <div className="flex items-center my-6">
        <hr className="flex-grow border-t border-white/30" />
        <span className="mx-4 text-gray-500 text-sm">O</span>
        <hr className="flex-grow border-t border-white/30" />
      </div>
      
      {isGoogleOAuthConfigured ? (
        <GoogleLoginButton 
          navigateTo={navigateTo} 
          setError={setError} 
          setLoading={setLoading}
          handleLogin={handleLogin}
        />
      ) : (
        <button 
          onClick={handleGoogleLoginFallback}
          disabled={loading}
          className="w-full flex items-center justify-center py-3 font-semibold text-gray-700 bg-white/50 border-2 border-white/30 rounded-xl shadow-lg hover:bg-white/70 transform transition disabled:opacity-50"
        >
          <GoogleIcon />
          Google OAuth (No configurado)
        </button>
      )}

      <div className="text-center text-sm text-gray-600 mt-6">
        <button onClick={() => navigateTo('forgot-password')} className="hover:text-monifly-dark-teal font-semibold">¿Olvidaste tu contraseña?</button>
        <span className="mx-2">|</span>
        <button onClick={() => navigateTo('signup')} className="hover:text-monifly-dark-teal font-semibold">Crear cuenta</button>
      </div>
    </div>
  );
}
