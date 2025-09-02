// utils/currency.js
export const formatPrice = (price, currency) => {
  const formatter = new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  });
  
  return formatter.format(price);
};

export const convertPrice = (price, fromCurrency, toCurrency, rates) => {
  if (fromCurrency === toCurrency) return price;
  return price * (rates[toCurrency] / rates[fromCurrency]);
};