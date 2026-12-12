
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
};

// Convertit les centimes en euros
export const formatCentsToEuros = (amount: number): string => {
  return formatPrice(amount / 100);
};

// Compatibilité avec les anciens imports
export const formatPriceToDollars = formatCentsToEuros;
