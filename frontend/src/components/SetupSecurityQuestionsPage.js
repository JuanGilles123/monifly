import React, { useState } from 'react';
import axios from 'axios';
import { MoniFlyLogo } from './Logo';

export default function SetupSecurityQuestionsPage({ navigateTo }) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const questions = [
      "¿Cuál era el nombre de tu primera mascota?",
      "¿Cuál es tu comida favorita?",
      "¿En qué ciudad naciste?",
  ];

  const handleQuestionChange = (index, value) => {
      const newQuestions = [...(formData.securityQuestions || [{}, {}])];
      newQuestions[index] = { ...newQuestions[index], question: value };
      setFormData({ ...formData, securityQuestions: newQuestions });
  };

  const handleAnswerChange = (index, value) => {
      const newAnswers = [...(formData.securityQuestions || [{}, {}])];
      newAnswers[index] = { ...newAnswers[index], answer: value };
      setFormData({ ...formData, securityQuestions: newAnswers });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const questionsPayload = formData.securityQuestions;
      for (const qa of questionsPayload) {
          await axios.post('http://127.0.0.1:8000/api/set-security-questions/', qa, {
              headers: { Authorization: `Bearer ${token}` }
          });
      }
      alert('¡Configuración completada! Bienvenido a MoniFly.');
      // Redirigir al dashboard
    } catch (err) {
      setError('No se pudo guardar la configuración.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-8">
      <div className="text-center mb-8">
        <MoniFlyLogo />
        <h1 className="text-2xl font-bold text-gray-800 mt-2">Último Paso</h1>
        <p className="text-gray-600 mt-2">Configura tus preguntas para proteger tu cuenta.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {[0, 1].map(index => (
            <div key={index} className="space-y-2">
                <select onChange={(e) => handleQuestionChange(index, e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700">
                    <option>Selecciona una pregunta...</option>
                    {questions.map(q => <option key={q} value={q}>{q}</option>)}
                </select>
                <input type="text" placeholder="Tu respuesta secreta" onChange={(e) => handleAnswerChange(index, e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700" required />
            </div>
        ))}
        {error && <p className="text-center text-red-500 bg-red-100 p-2 rounded-lg">{error}</p>}
        <button type="submit" disabled={loading} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg disabled:opacity-50">
          {loading ? 'Guardando...' : 'Finalizar y Entrar'}
        </button>
      </form>
    </div>
  );
}