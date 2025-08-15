import React from 'react';
// Importamos la imagen del logo
import logoImage from '../assets/logo.png';

export const MoniFlyLogo = ({ size = 220, className = '' }) => (
  // Simplemente mostramos la imagen importada
  <img
    src={logoImage}
    alt="MoniFly Logo"
    className={className}
    style={{ width: size, height: 'auto' }} // Ajustamos el tamaño
  />
);
