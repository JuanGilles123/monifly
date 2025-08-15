export const formatCurrency = (value, currency = 'USD') => {
  const numericValue = Number(value);
  if (isNaN(numericValue)) {
    return '$0';
  }

  // Formato específico para Pesos Colombianos (sin decimales)
  if (currency === 'COP') {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(numericValue);
  }

  // Formato por defecto para Dólares y otras monedas
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(numericValue);
};