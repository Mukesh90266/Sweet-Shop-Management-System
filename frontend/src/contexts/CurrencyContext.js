import React, { createContext, useContext, useState } from 'react'

const CurrencyContext = createContext()

export const useCurrency = () => {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}

export const CurrencyProvider = ({ children }) => {
  const [showBothCurrencies, setShowBothCurrencies] = useState(true)
  const [primaryCurrency, setPrimaryCurrency] = useState('USD') // USD or INR

  const USD_TO_INR_RATE = 83.12

  const formatPrice = (usdPrice) => {
    const inrPrice = (usdPrice * USD_TO_INR_RATE).toFixed(0)
    
    if (!showBothCurrencies) {
      return primaryCurrency === 'USD' ? `$${usdPrice}` : `₹${inrPrice}`
    }
    
    return primaryCurrency === 'USD' 
      ? `$${usdPrice} / ₹${inrPrice}`
      : `₹${inrPrice} / $${usdPrice}`
  }

  const getUSDPrice = (usdPrice) => `$${usdPrice}`
  const getINRPrice = (usdPrice) => `₹${(usdPrice * USD_TO_INR_RATE).toFixed(0)}`

  const toggleCurrency = () => {
    setPrimaryCurrency(prev => prev === 'USD' ? 'INR' : 'USD')
  }

  const toggleBothCurrencies = () => {
    setShowBothCurrencies(prev => !prev)
  }

  const value = {
    showBothCurrencies,
    primaryCurrency,
    formatPrice,
    getUSDPrice,
    getINRPrice,
    toggleCurrency,
    toggleBothCurrencies,
    USD_TO_INR_RATE
  }

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  )
}