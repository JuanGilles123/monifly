import React, { useState } from 'react';
import axios from 'axios';
import { MoniFlyLogo } from './Logo';

export default function SecurityQuestionsPage({ navigateTo }) {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUsernameSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/get-user-questions/', { username });
      setQuestions(response.data);
      setStep(2);
    } catch (err) {
      setError('Usuario no encontrado.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswersSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const answersPayload = questions.map(q => ({ id: q.id, answer: answers[q.id] || '' }));
    try {
      await axios.post('http://127.0.0.1:8000/api/verify-answers/', { username, answers: answersPayload });
      setStep(3);
    } catch (err) {
      setError('Una o más respuestas son incorrectas.');
    } finally {
      setLoading(false);
    }
  };
  
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://127.0.0.1:8000/api/reset-password/', { username, password: newPassword });
      alert('Contraseña actualizada. Ahora puedes iniciar sesión.');
      navigateTo('login');
    } catch (err) {
      setError('No se pudo actualizar la contraseña.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  return (
    <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
      <div className="text-center mb-8">
        <MoniFlyLogo />
        <h1 className="text-2xl font-bold text-gray-800 mt-2">Recuperar Contraseña</h1>
      </div>

      {step === 1 && (
        <form onSubmit={handleUsernameSubmit} className="space-y-6">
          <p className="text-center text-gray-600">Ingresa tu nombre de usuario para empezar.</p>
          <input type="text" placeholder="Nombre de usuario" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
          <button type="submit" disabled={loading} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg disabled:opacity-50">{loading ? 'Buscando...' : 'Siguiente'}</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleAnswersSubmit} className="space-y-4">
          <p className="text-center text-gray-600">Responde a tus preguntas de seguridad.</p>
          {questions.map(q => (
            <div key={q.id}>
              <label className="block text-sm font-medium text-gray-700">{q.question}</label>
              <input type="text" onChange={(e) => handleAnswerChange(q.id, e.target.value)} className="mt-1 w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
            </div>
          ))}
          <button type="submit" disabled={loading} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg disabled:opacity-50">{loading ? 'Verificando...' : 'Verificar'}</button>
        </form>
      )}
      
      {step === 3 && (
        <form onSubmit={handlePasswordReset} className="space-y-6">
          <p className="text-center text-gray-600">Ingresa tu nueva contraseña.</p>
          <input type="password" placeholder="Nueva contraseña" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
          <button type="submit" disabled={loading} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg disabled:opacity-50">{loading ? 'Guardando...' : 'Actualizar Contraseña'}</button>
        </form>
      )}

      {error && <p className="text-center text-red-500 bg-red-100 p-2 rounded-lg mt-4">{error}</p>}
      <div className="text-center text-sm text-gray-600 mt-6">
        <button onClick={() => navigateTo('login')} className="hover:text-monifly-dark-teal font-semibold">Volver a Inicio de Sesión</button>
      </div>
    </div>
  );
}
