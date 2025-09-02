// contexts/CurrencyContext.js
import React, { createContext, useState, useEffect } from 'react';

export const CurrencyContext = createContext();

const CURRENCY_RATES = {
  AED: 1,
  USD: 0.27 // Example rate (1 AED = 0.27 USD)
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('AED');
  const [rate, setRate] = useState(1);
  
  // You could fetch rates from an API here
  useEffect(() => {
    setRate(CURRENCY_RATES[currency] || 1);
  }, [currency]);

  return (
    <CurrencyContext.Provider value={{ currency, rate, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};