export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const parseCurrency = (value) => {
  if (typeof value === 'string') {
    return parseFloat(value.replace(/[^0-9,-]/g, '').replace(',', '.'));
  }
  return parseFloat(value) || 0;
};

export const validatePositiveNumber = (value) => {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
};

export const validatePositiveNumberOrZero = (value) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= 0;
};
