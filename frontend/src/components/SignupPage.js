import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import axios from 'axios';

// ... (Step1 y Step2 sin cambios) ...
const Step1 = ({ nextStep, formData, setFormData }) => { const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); }; return <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-6"><h2 className="text-2xl font-semibold text-gray-700 text-center">Crea tu cuenta</h2><p className="text-center text-gray-500">Empecemos con lo básico.</p><div className="relative"><input type="text" name="username" placeholder="Elige un nombre de usuario" value={formData.username || ''} onChange={handleChange} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required /></div><div className="relative"><input type="email" name="email" placeholder="Tu correo electrónico" value={formData.email || ''} onChange={handleChange} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required /></div><div className="relative"><input type="password" name="password" placeholder="Crea una contraseña segura" value={formData.password || ''} onChange={handleChange} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required /></div><button onClick={nextStep} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg">Siguiente</button></motion.div> };
const Step2 = ({ nextStep, prevStep, formData, setFormData }) => { const [preview, setPreview] = useState(null); const handleFileChange = (e) => { const file = e.target.files[0]; if (file) { setFormData({ ...formData, profilePicture: file }); setPreview(URL.createObjectURL(file)); } }; const handleCurrencyChange = (e) => { setFormData({ ...formData, currency: e.target.value }); }; return <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-6"><h2 className="text-2xl font-semibold text-gray-700 text-center">Personaliza tu perfil</h2><p className="text-center text-gray-500">¡Hazlo tuyo!</p><div className="flex flex-col items-center space-y-4"><div className="w-24 h-24 rounded-full bg-white/50 flex items-center justify-center overflow-hidden">{preview ? (<img src={preview} alt="Profile preview" className="w-full h-full object-cover" />) : (<span className="text-gray-500">Foto</span>)}</div><label htmlFor="profile-picture" className="cursor-pointer text-sm font-semibold text-monifly-dark-teal">Subir una foto</label><input id="profile-picture" type="file" className="hidden" accept="image/*" onChange={handleFileChange} /></div><div><label className="block text-sm font-medium text-gray-600 mb-2">Moneda Principal</label><select value={formData.currency || 'USD'} onChange={handleCurrencyChange} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-monifly-light-blue"><option value="USD">USD</option><option value="EUR">EUR</option><option value="COP">COP</option></select></div><div className="flex justify-between space-x-4"><button onClick={prevStep} className="w-full py-3 font-semibold text-gray-700 bg-white/50 rounded-xl shadow-lg">Atrás</button><button onClick={nextStep} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg">Siguiente</button></div></motion.div> };
const Step3 = ({ nextStep, prevStep, formData, setFormData }) => { const goals = ['Ahorrar para un viaje', 'Salir de deudas', 'Crear fondo de emergencia', 'Comprar una casa', 'Invertir', 'Planear mi retiro']; const toggleGoal = (goal) => { const currentGoals = formData.goals || []; if (currentGoals.includes(goal)) { setFormData({ ...formData, goals: currentGoals.filter(g => g !== goal) }); } else { setFormData({ ...formData, goals: [...currentGoals, goal] }); } }; return <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-6"><h2 className="text-2xl font-semibold text-gray-700 text-center">¿Cuáles son tus metas?</h2><p className="text-center text-gray-500">Elige una o más.</p><div className="grid grid-cols-2 gap-4">{goals.map(goal => { const isSelected = formData.goals?.includes(goal); return (<button key={goal} onClick={() => toggleGoal(goal)} className={`p-4 rounded-xl text-sm font-semibold transition border-2 ${isSelected ? 'bg-blue-100 border-monifly-light-blue text-monifly-dark-teal' : 'bg-white/50 border-white/30 text-gray-700'}`}>{goal}</button>)})}</div><div className="flex justify-between space-x-4 pt-4"><button onClick={prevStep} className="w-full py-3 font-semibold text-gray-700 bg-white/50 rounded-xl shadow-lg">Atrás</button><button onClick={nextStep} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg">Siguiente</button></div></motion.div> };

// --- NUEVO PASO 4 ---
const Step4 = ({ prevStep, formData, setFormData, handleSubmit }) => {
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

    return (
        <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-700 text-center">Preguntas de Seguridad</h2>
            <p className="text-center text-gray-500">Elige dos preguntas para recuperar tu cuenta si olvidas la contraseña.</p>
            
            {[0, 1].map(index => (
                <div key={index} className="space-y-2">
                    <select onChange={(e) => handleQuestionChange(index, e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700">
                        <option>Selecciona una pregunta...</option>
                        {questions.map(q => <option key={q} value={q}>{q}</option>)}
                    </select>
                    <input type="text" placeholder="Tu respuesta secreta" onChange={(e) => handleAnswerChange(index, e.target.value)} className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl text-gray-700" />
                </div>
            ))}

            <div className="flex justify-between space-x-4 pt-4">
                <button onClick={prevStep} className="w-full py-3 font-semibold text-gray-700 bg-white/50 rounded-xl shadow-lg">Atrás</button>
                <button onClick={handleSubmit} className="w-full py-3 font-semibold text-white bg-gradient-to-r from-monifly-dark-teal to-monifly-light-blue rounded-xl shadow-lg">Finalizar Registro</button>
            </div>
        </motion.div>
    );
};

export default function SignupPage({ navigateTo }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    try {
      // 1. Registrar al usuario
      await axios.post('http://127.0.0.1:8000/api/register/', {
          username: formData.username, email: formData.email, password: formData.password,
      });

      // 2. Iniciar sesión para obtener el token
      const tokenResponse = await axios.post('http://127.0.0.1:8000/api/token/', {
          username: formData.username, password: formData.password,
      });
      const token = tokenResponse.data.access;

      // 3. Guardar las preguntas de seguridad con el token
      const questionsPayload = formData.securityQuestions;
      for (const qa of questionsPayload) {
          await axios.post('http://127.0.0.1:8000/api/set-security-questions/', qa, {
              headers: { Authorization: `Bearer ${token}` }
          });
      }

      alert('¡Tu cuenta ha sido creada! Ahora puedes iniciar sesión.');
      navigateTo('login');
    } catch (error) {
        const errorMessages = Object.values(error.response?.data || {'error': ['Ocurrió un error desconocido']}).flat();
        alert(`Error en el registro: ${errorMessages[0]}`);
    }
  };

  return (
    <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 overflow-hidden">
      <AnimatePresence mode="wait">
        {step === 1 && <Step1 key="step1" nextStep={nextStep} formData={formData} setFormData={setFormData} />}
        {step === 2 && <Step2 key="step2" nextStep={nextStep} prevStep={prevStep} formData={formData} setFormData={setFormData} />}
        {step === 3 && <Step3 key="step3" nextStep={nextStep} prevStep={prevStep} formData={formData} setFormData={setFormData} />}
        {step === 4 && <Step4 key="step4" prevStep={prevStep} formData={formData} setFormData={setFormData} handleSubmit={handleSubmit} />}
      </AnimatePresence>
      <div className="text-center text-sm text-gray-600 mt-6">
        <button onClick={() => navigateTo('login')} className="hover:text-monifly-dark-teal font-semibold">¿Ya tienes una cuenta? Inicia sesión</button>
      </div>
    </div>
  );
}
