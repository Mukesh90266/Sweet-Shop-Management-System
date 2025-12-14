// Currency conversion utility
const USD_TO_INR_RATE = 83.12 // Current exchange rate (you can update this)

export const formatPrice = (usdPrice) => {
  const inrPrice = (usdPrice * USD_TO_INR_RATE).toFixed(0)
  return {
    usd: `$${usdPrice}`,
    inr: `₹${inrPrice}`,
    combined: `$${usdPrice} / ₹${inrPrice}`
  }
}

export const formatPriceDisplay = (usdPrice, showBoth = true) => {
  const prices = formatPrice(usdPrice)
  return showBoth ? prices.combined : prices.usd
}