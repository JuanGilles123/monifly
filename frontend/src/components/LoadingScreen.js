import React from 'react';
import { motion } from 'framer-motion';
import { MoniFlyLogo } from './Logo';

// Añadimos estilos directamente aquí para la animación del fondo
const styles = `
@keyframes gradient-animation {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.liquid-gradient {
  background: linear-gradient(-45deg, #52A9D8, #008080, #2c5282, #52A9D8);
  background-size: 400% 400%;
  animation: gradient-animation 15s ease infinite;
}
`;

export default function LoadingScreen() {
  return (
    <>
      <style>{styles}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Fondo animado */}
        <div className="absolute inset-0 liquid-gradient z-0"></div>
        
        {/* Capa de "cristal" */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-2xl z-10"></div>

        {/* Contenido centrado */}
        <div className="relative z-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            <MoniFlyLogo size={400} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-4 h-1 w-24 bg-white/50 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-white"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: 1 }}
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
