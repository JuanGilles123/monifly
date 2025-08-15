import React from 'react';
import axios from 'axios';
import { useGoogleLogin } from '@react-oauth/google';
import { GoogleIcon } from './GoogleIcon';

export function GoogleLoginButton({ navigateTo, setError, setLoading, handleLogin }) {
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      setError('');
      try {
        console.log('Google OAuth response:', tokenResponse);
        
        // Obtener información del usuario usando el access_token
        const userInfoResponse = await axios.get(
          `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.access_token}`
        );
        
        console.log('User info from Google:', userInfoResponse.data);
        
        // Enviar la información al backend
        const response = await axios.post(`${process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api'}/auth/google/`, {
          access_token: tokenResponse.access_token,
          user_info: userInfoResponse.data
        });
        
        handleLogin(response.data); // Usar la función handleLogin del App.js
        
        if (response.data.is_new_user) {
          alert('¡Bienvenido! Como es tu primera vez, por favor configura tus preguntas de seguridad.');
          navigateTo('setup-security-questions');
        } else {
          alert('¡Inicio de sesión con Google exitoso!');
        }
      } catch (err) {
        console.error('Error en Google Login:', err);
        console.error('Error details:', err.response?.data);
        
        if (err.response?.status === 400) {
          setError(`Error del servidor: ${err.response?.data?.error || 'Datos inválidos enviados al servidor'}`);
        } else {
          setError('No se pudo iniciar sesión con Google. Por favor, intenta de nuevo.');
        }
      } finally {
        setLoading(false);
      }
    },
    onError: (error) => {
      console.error('Error de Google OAuth:', error);
      setLoading(false);
      
      // Manejar errores específicos de OAuth
      if (error.error === 'invalid_client') {
        setError('❌ Error de configuración: El Client ID de Google OAuth no es válido. Consulta SOLUCIONAR_OAUTH_ERROR.md');
      } else if (error.error === 'access_denied') {
        setError('Acceso denegado: Has cancelado el inicio de sesión con Google.');
      } else if (error.error === 'popup_blocked') {
        setError('Popup bloqueado: Por favor, permite popups para este sitio web.');
      } else {
        setError(`Error de Google OAuth: ${error.error || 'Error desconocido'}. Consulta la consola para más detalles.`);
      }
    },
  });

  return (
    <button 
      onClick={handleGoogleLogin}
      className="w-full flex items-center justify-center py-3 font-semibold text-gray-700 bg-white/50 border-2 border-white/30 rounded-xl shadow-lg hover:bg-white/70 transform transition disabled:opacity-50"
    >
      <GoogleIcon />
      Continuar con Google
    </button>
  );
}
