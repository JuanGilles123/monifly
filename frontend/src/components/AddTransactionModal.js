import React, { useState } from 'react';
import { motion } from 'framer-motion';
import apiClient from '../api/axiosConfig';

export default function AddTransactionModal({ onClose, onTransactionAdded }) {
  const [type, setType] = useState('EXPENSE');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { type, amount, description, date };
      await apiClient.post('/transactions/', payload);
      onTransactionAdded();
      onClose();
    } catch (error) {
      console.error("Failed to add transaction", error);
      alert("Error al añadir la transacción.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-lg w-full max-w-md border border-white/30"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Añadir Transacción</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue">
              <option value="EXPENSE">Gasto</option>
              <option value="INCOME">Ingreso</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Monto</label>
            <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Descripción</label>
            <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Fecha</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full p-3 bg-white/50 border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-monifly-light-blue" required />
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="px-6 py-2 text-gray-700 bg-white/50 rounded-lg hover:bg-white/80 border border-white/30">Cancelar</button>
            <button type="submit" className="px-6 py-2 text-white bg-monifly-dark-teal rounded-lg hover:opacity-90">Guardar</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
